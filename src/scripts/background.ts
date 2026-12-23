/**
 * Live background: orders move along lines through eight desks.
 * Some get stuck (amber). A helper connects to them and they move again (lime).
 */
interface Order {
  lane: number;
  x: number;
  speed: number;
  state: 'moving' | 'stuck' | 'freed';
  wait: number;
}
interface Point {
  x: number;
  y: number;
}

const smooth = (value: number) => {
  const v = Math.max(0, Math.min(1, value));
  return v * v * (3 - 2 * v);
};
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

export class OrdersBackground {
  /** 0 to 1: how far the visitor is through the scroll story. */
  progress = 0;
  /** True while the story text is in the centre of the screen. */
  inStory = false;

  private readonly context: CanvasRenderingContext2D;
  private readonly lanes = innerWidth < 700 ? 11 : 15;
  private readonly orders: Order[];
  private readonly helpers = Array.from({ length: 6 }, (_, i) => ({
    x: 0.3 + 0.13 * i,
    y: 0.18 + 0.64 * ((i * 0.37) % 1),
    phase: Math.random() * 6,
  }));
  private pointer: Point | null = null;
  private width = 0;
  private height = 0;
  private time = 0;

  constructor(private readonly canvas: HTMLCanvasElement) {
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas is not available');
    this.context = context;
    this.orders = Array.from({ length: this.lanes * 4 }, (_, i) => ({
      lane: i % this.lanes,
      x: Math.random() * 1.05 - 0.05,
      speed: 0.035 + Math.random() * 0.05,
      state: 'moving',
      wait: 0,
    }));
    for (let i = 0; i < 500; i++) this.step(0.05);
  }

  resize() {
    const box = this.canvas.parentElement!;
    this.width = box.clientWidth;
    this.height = box.clientHeight;
    const ratio = Math.min(1.5, devicePixelRatio || 1);
    this.canvas.width = this.width * ratio;
    this.canvas.height = this.height * ratio;
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
    this.draw();
  }

  setPointer(clientX: number, clientY: number) {
    const box = this.canvas.getBoundingClientRect();
    this.pointer = { x: clientX - box.left, y: clientY - box.top };
  }

  isVisible() {
    const box = this.canvas.getBoundingClientRect();
    return box.bottom > 0 && box.top < innerHeight;
  }

  step(seconds: number) {
    this.time += seconds;
    const ending = this.progress > 0.8;
    const chance = ending ? 0.03 : 0.22 + this.progress * 0.9;
    const rate = ending ? 6 : 1 - this.progress * 0.7;
    const desk = (x: number) => Math.floor((x - 0.06) / 0.125);

    for (const order of this.orders) {
      if (order.state === 'stuck') {
        if (
          this.pointer &&
          distance({ x: order.x * this.width, y: this.laneY(order.lane, order.x) }, this.pointer) < 110
        )
          order.wait = Math.min(order.wait, 0.7);
        order.wait -= seconds * (order.wait < 0.9 ? 1 : rate);
        if (order.wait <= 0) order.state = 'freed';
        continue;
      }
      const before = desk(order.x);
      order.x += order.speed * seconds * (order.state === 'freed' ? 2.2 : 1);
      const after = desk(order.x);
      if (after !== before && after >= 0 && after < 8 && Math.random() < chance * (order.state === 'freed' ? 0.3 : 1)) {
        order.state = 'stuck';
        order.wait = 2.5 + Math.random() * 4;
      }
      if (order.x > 1.06) {
        order.x = -0.06;
        order.state = 'moving';
      }
    }
  }

  draw() {
    const { context: c, width: w, height: h } = this;
    if (!w || !h) return;
    c.clearRect(0, 0, w, h);

    c.lineWidth = 1;
    for (let lane = 0; lane < this.lanes; lane++) {
      for (let i = 0; i < 40; i++) {
        const from = { x: (i / 40) * w, y: this.laneY(lane, i / 40) };
        this.line(
          from,
          { x: ((i + 1) / 40) * w, y: this.laneY(lane, (i + 1) / 40) },
          `rgba(127,176,173,${0.34 * this.fade(from)})`,
        );
      }
    }

    const helpers: Point[] = this.helpers.map((u) => ({
      x: (u.x + Math.sin(this.time * 0.2 + u.phase) * 0.03) * w,
      y: (u.y + Math.cos(this.time * 0.26 + u.phase) * 0.05) * h,
    }));
    if (this.pointer) helpers.push(this.pointer);
    helpers.forEach((a, i) =>
      helpers.slice(i + 1).forEach((b) => {
        if (distance(a, b) < w * 0.32)
          this.line(a, b, `rgba(207,224,74,${0.22 * Math.min(this.fade(a), this.fade(b))})`);
      }),
    );

    for (const order of this.orders) {
      const at = { x: order.x * w, y: this.laneY(order.lane, order.x) };
      const alpha = this.fade(at);
      const stuck = order.state === 'stuck';
      if (stuck && order.wait < 0.9) {
        const near = helpers.reduce((best, u) => (distance(u, at) < distance(best, at) ? u : best));
        const reach = 1 - Math.max(0, order.wait) / 0.9;
        c.lineWidth = 2;
        this.line(
          near,
          { x: near.x + (at.x - near.x) * reach, y: near.y + (at.y - near.y) * reach },
          `rgba(207,224,74,${0.95 * alpha})`,
        );
        c.lineWidth = 1;
      }
      const colour = stuck ? '255,178,26' : order.state === 'freed' ? '207,224,74' : '214,232,230';
      const size = stuck ? 13 : 9;
      c.fillStyle = `rgba(${colour},${(order.state === 'moving' ? 0.6 : 1) * alpha})`;
      c.fillRect(at.x - size / 2, at.y - size / 2, size, size);
      if (stuck) {
        const ring = size + 8 + Math.sin(this.time * 3 + order.lane) * 3;
        c.strokeStyle = `rgba(255,178,26,${0.45 * alpha})`;
        c.strokeRect(at.x - ring / 2, at.y - ring / 2, ring, ring);
      }
    }

    for (const helper of helpers) {
      const alpha = this.fade(helper);
      c.fillStyle = `rgba(207,224,74,${alpha})`;
      c.beginPath();
      c.arc(helper.x, helper.y, 5, 0, 7);
      c.fill();
      c.strokeStyle = `rgba(207,224,74,${0.6 * alpha})`;
      c.beginPath();
      c.arc(helper.x, helper.y, 12, 0, 7);
      c.stroke();
    }
  }

  private line(a: Point, b: Point, colour: string) {
    this.context.strokeStyle = colour;
    this.context.beginPath();
    this.context.moveTo(a.x, a.y);
    this.context.lineTo(b.x, b.y);
    this.context.stroke();
  }

  private laneY(lane: number, x: number) {
    return (
      this.height * ((lane + 0.5) / this.lanes) + Math.sin(x * 5 + lane * 1.7 + this.time * 0.3) * this.height * 0.02
    );
  }

  /** Keeps the background faint behind text. */
  private fade({ x, y }: Point) {
    if (this.inStory) return 0.1 + 0.9 * smooth((Math.abs(y / this.height - 0.5) - 0.17) / 0.16);
    if (this.width < 760) return 0.07 + 0.93 * smooth((y / this.height - 0.66) / 0.14);
    return 0.07 + 0.93 * smooth((x / this.width - 0.5) / 0.16);
  }
}
