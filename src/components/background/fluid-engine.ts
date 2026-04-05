/**
 * Grid-based 2D fluid simulation using Jos Stam's stable fluid solver.
 * Pure TypeScript -- no DOM, no React dependencies.
 *
 * Uses Float32Array for velocity (vx, vy) and density fields.
 * Supports external density/velocity injection (cursor interaction).
 */

export class FluidSimulation {
  readonly N: number;
  readonly size: number;

  private density: Float32Array;
  private densityPrev: Float32Array;
  private vx: Float32Array;
  private vy: Float32Array;
  private vxPrev: Float32Array;
  private vyPrev: Float32Array;

  private readonly diffusion: number;
  private readonly viscosity: number;
  private readonly iterations: number;

  constructor(
    gridWidth: number,
    gridHeight: number,
    options?: {
      diffusion?: number;
      viscosity?: number;
      iterations?: number;
    }
  ) {
    // Use the larger dimension for the square grid (Stam solver is square)
    this.N = Math.max(gridWidth, gridHeight);
    this.size = (this.N + 2) * (this.N + 2);

    this.diffusion = options?.diffusion ?? 0.0001;
    this.viscosity = options?.viscosity ?? 0;
    this.iterations = options?.iterations ?? 4;

    this.density = new Float32Array(this.size);
    this.densityPrev = new Float32Array(this.size);
    this.vx = new Float32Array(this.size);
    this.vy = new Float32Array(this.size);
    this.vxPrev = new Float32Array(this.size);
    this.vyPrev = new Float32Array(this.size);
  }

  private idx(x: number, y: number): number {
    const cx = Math.min(Math.max(x, 0), this.N + 1);
    const cy = Math.min(Math.max(y, 0), this.N + 1);
    return cx + (this.N + 2) * cy;
  }

  /**
   * Add density at a grid cell position.
   */
  addDensity(x: number, y: number, amount: number): void {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    if (ix < 1 || ix > this.N || iy < 1 || iy > this.N) return;
    this.density[this.idx(ix, iy)] += amount;
  }

  /**
   * Add velocity at a grid cell position.
   */
  addVelocity(x: number, y: number, amountX: number, amountY: number): void {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    if (ix < 1 || ix > this.N || iy < 1 || iy > this.N) return;
    const index = this.idx(ix, iy);
    this.vx[index] += amountX;
    this.vy[index] += amountY;
  }

  /**
   * Read density at a grid cell position.
   */
  getDensity(x: number, y: number): number {
    const ix = Math.min(Math.max(Math.floor(x), 0), this.N + 1);
    const iy = Math.min(Math.max(Math.floor(y), 0), this.N + 1);
    return this.density[this.idx(ix, iy)];
  }

  /**
   * Advance the simulation by one timestep.
   */
  step(dt: number): void {
    const N = this.N;
    const visc = this.viscosity;
    const diff = this.diffusion;
    const iter = this.iterations;

    // Velocity step
    this.diffuse(1, this.vxPrev, this.vx, visc, dt, iter);
    this.diffuse(2, this.vyPrev, this.vy, visc, dt, iter);

    this.project(this.vxPrev, this.vyPrev, this.vx, this.vy);

    this.advect(1, this.vx, this.vxPrev, this.vxPrev, this.vyPrev, dt);
    this.advect(2, this.vy, this.vyPrev, this.vxPrev, this.vyPrev, dt);

    this.project(this.vx, this.vy, this.vxPrev, this.vyPrev);

    // Density step
    this.diffuse(0, this.densityPrev, this.density, diff, dt, iter);
    this.advect(0, this.density, this.densityPrev, this.vx, this.vy, dt);

    // Decay density slowly to prevent accumulation
    for (let i = 0; i < this.size; i++) {
      this.density[i] *= 0.99;
    }
  }

  /**
   * Set boundary conditions for the field.
   * b=0: density (scalar), b=1: horizontal velocity, b=2: vertical velocity
   */
  private setBounds(b: number, x: Float32Array): void {
    const N = this.N;
    for (let i = 1; i <= N; i++) {
      x[this.idx(0, i)] = b === 1 ? -x[this.idx(1, i)] : x[this.idx(1, i)];
      x[this.idx(N + 1, i)] =
        b === 1 ? -x[this.idx(N, i)] : x[this.idx(N, i)];
      x[this.idx(i, 0)] = b === 2 ? -x[this.idx(i, 1)] : x[this.idx(i, 1)];
      x[this.idx(i, N + 1)] =
        b === 2 ? -x[this.idx(i, N)] : x[this.idx(i, N)];
    }

    // Corners
    x[this.idx(0, 0)] =
      0.5 * (x[this.idx(1, 0)] + x[this.idx(0, 1)]);
    x[this.idx(0, N + 1)] =
      0.5 * (x[this.idx(1, N + 1)] + x[this.idx(0, N)]);
    x[this.idx(N + 1, 0)] =
      0.5 * (x[this.idx(N, 0)] + x[this.idx(N + 1, 1)]);
    x[this.idx(N + 1, N + 1)] =
      0.5 * (x[this.idx(N, N + 1)] + x[this.idx(N + 1, N)]);
  }

  /**
   * Diffuse field values to neighboring cells (Gauss-Seidel relaxation).
   */
  private diffuse(
    b: number,
    x: Float32Array,
    x0: Float32Array,
    diff: number,
    dt: number,
    iter: number
  ): void {
    const N = this.N;
    const a = dt * diff * N * N;
    const divisor = 1 + 4 * a;

    for (let k = 0; k < iter; k++) {
      for (let j = 1; j <= N; j++) {
        for (let i = 1; i <= N; i++) {
          x[this.idx(i, j)] =
            (x0[this.idx(i, j)] +
              a *
                (x[this.idx(i - 1, j)] +
                  x[this.idx(i + 1, j)] +
                  x[this.idx(i, j - 1)] +
                  x[this.idx(i, j + 1)])) /
            divisor;
        }
      }
      this.setBounds(b, x);
    }
  }

  /**
   * Advect field values along the velocity field (semi-Lagrangian).
   */
  private advect(
    b: number,
    d: Float32Array,
    d0: Float32Array,
    velocX: Float32Array,
    velocY: Float32Array,
    dt: number
  ): void {
    const N = this.N;
    const dtx = dt * N;
    const dty = dt * N;

    for (let j = 1; j <= N; j++) {
      for (let i = 1; i <= N; i++) {
        let x = i - dtx * velocX[this.idx(i, j)];
        let y = j - dty * velocY[this.idx(i, j)];

        // Clamp to grid boundaries
        if (x < 0.5) x = 0.5;
        if (x > N + 0.5) x = N + 0.5;
        if (y < 0.5) y = 0.5;
        if (y > N + 0.5) y = N + 0.5;

        const i0 = Math.floor(x);
        const i1 = i0 + 1;
        const j0 = Math.floor(y);
        const j1 = j0 + 1;

        const s1 = x - i0;
        const s0 = 1 - s1;
        const t1 = y - j0;
        const t0 = 1 - t1;

        d[this.idx(i, j)] =
          s0 * (t0 * d0[this.idx(i0, j0)] + t1 * d0[this.idx(i0, j1)]) +
          s1 * (t0 * d0[this.idx(i1, j0)] + t1 * d0[this.idx(i1, j1)]);
      }
    }
    this.setBounds(b, d);
  }

  /**
   * Pressure solve to enforce incompressibility (Helmholtz-Hodge decomposition).
   */
  private project(
    velocX: Float32Array,
    velocY: Float32Array,
    p: Float32Array,
    div: Float32Array
  ): void {
    const N = this.N;
    const h = 1.0 / N;

    // Compute divergence
    for (let j = 1; j <= N; j++) {
      for (let i = 1; i <= N; i++) {
        div[this.idx(i, j)] =
          (-0.5 *
            h *
            (velocX[this.idx(i + 1, j)] -
              velocX[this.idx(i - 1, j)] +
              velocY[this.idx(i, j + 1)] -
              velocY[this.idx(i, j - 1)]));
        p[this.idx(i, j)] = 0;
      }
    }
    this.setBounds(0, div);
    this.setBounds(0, p);

    // Solve pressure (Gauss-Seidel)
    for (let k = 0; k < this.iterations; k++) {
      for (let j = 1; j <= N; j++) {
        for (let i = 1; i <= N; i++) {
          p[this.idx(i, j)] =
            (div[this.idx(i, j)] +
              p[this.idx(i - 1, j)] +
              p[this.idx(i + 1, j)] +
              p[this.idx(i, j - 1)] +
              p[this.idx(i, j + 1)]) /
            4;
        }
      }
      this.setBounds(0, p);
    }

    // Subtract pressure gradient from velocity
    for (let j = 1; j <= N; j++) {
      for (let i = 1; i <= N; i++) {
        velocX[this.idx(i, j)] -=
          0.5 * N * (p[this.idx(i + 1, j)] - p[this.idx(i - 1, j)]);
        velocY[this.idx(i, j)] -=
          0.5 * N * (p[this.idx(i, j + 1)] - p[this.idx(i, j - 1)]);
      }
    }
    this.setBounds(1, velocX);
    this.setBounds(2, velocY);
  }
}
