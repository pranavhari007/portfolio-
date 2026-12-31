import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';

type GameStatus = 'idle' | 'playing' | 'paused' | 'won' | 'lost';

interface Brick {
  x: number;
  y: number;
  w: number;
  h: number;
  alive: boolean;
  color: string;
}

const LOGICAL_WIDTH = 840;
const LOGICAL_HEIGHT = 480;

const FONT_3X5: Record<string, string[]> = {
  T: ['111', '010', '010', '010', '010'],
  U: ['101', '101', '101', '101', '111'],
  R: ['110', '101', '110', '101', '101'],
  N: ['101', '111', '111', '111', '101'],
  I: ['111', '010', '010', '010', '111'],
  G: ['111', '100', '101', '101', '111'],
  D: ['110', '101', '101', '101', '110'],
  E: ['111', '100', '110', '100', '111'],
  A: ['010', '101', '111', '101', '101'],
  S: ['111', '100', '111', '001', '111'],
  O: ['111', '101', '101', '101', '111'],
  L: ['100', '100', '100', '100', '111'],
  Y: ['101', '101', '010', '010', '010'],
  '.': ['000', '000', '000', '000', '010'],
  ' ': ['000', '000', '000', '000', '000'],
};

function createPhraseBricks(): Brick[] {
  const lines = ['TURNING IDEAS', 'INTO REALITY.'];
  const bricks: Brick[] = [];
  const brickW = 12;
  const brickH = 10;
  const gapX = 2.5;
  const gapY = 3;
  const charStep = 4; // 3 cols + 1 spacer col
  const startY = 46;
  const lineGap = 24;

  lines.forEach((line, lineIndex) => {
    const totalCols = line.length * charStep - 1;
    const lineWidth = totalCols * (brickW + gapX) - gapX;
    const startX = (LOGICAL_WIDTH - lineWidth) / 2;
    const baseY = startY + lineIndex * (5 * (brickH + gapY) + lineGap);

    for (let cIdx = 0; cIdx < line.length; cIdx++) {
      const ch = line[cIdx];
      const glyph = FONT_3X5[ch] ?? FONT_3X5[' '];
      const isAccentWord =
        (lineIndex === 0 && cIdx >= 8) || (lineIndex === 1 && cIdx >= 5);

      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 3; c++) {
          if (glyph[r][c] === '1') {
            const col = cIdx * charStep + c;
            bricks.push({
              x: startX + col * (brickW + gapX),
              y: baseY + r * (brickH + gapY),
              w: brickW,
              h: brickH,
              alive: true,
              color: isAccentWord ? '#FF6B35' : '#F5F5F5',
            });
          }
        }
      }
    }
  });

  return bricks;
}

export function BrickBreaker() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<GameStatus>('idle');
  const [score, setScore] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);

  const stateRef = useRef({
    status: 'idle' as GameStatus,
    score: 0,
    lives: 3,
    paddleX: LOGICAL_WIDTH / 2 - 58,
    paddleW: 116,
    paddleH: 12,
    ballX: LOGICAL_WIDTH / 2,
    ballY: LOGICAL_HEIGHT - 54,
    ballVX: 4.1,
    ballVY: -4.4,
    ballR: 7,
    keys: { left: false, right: false },
    bricks: createPhraseBricks(),
  });

  const resetBallAndPaddle = () => {
    const s = stateRef.current;
    s.paddleX = LOGICAL_WIDTH / 2 - s.paddleW / 2;
    s.ballX = LOGICAL_WIDTH / 2;
    s.ballY = LOGICAL_HEIGHT - 54;
    s.ballVX = (Math.random() > 0.5 ? 1 : -1) * 4.1;
    s.ballVY = -4.4;
  };

  const resetGame = useCallback((autoStart = false) => {
    const s = stateRef.current;
    s.bricks = createPhraseBricks();
    s.score = 0;
    s.lives = 3;
    resetBallAndPaddle();
    const nextStatus: GameStatus = autoStart ? 'playing' : 'idle';
    s.status = nextStatus;
    setScore(0);
    setLives(3);
    setStatus(nextStatus);
  }, []);

  const togglePlayPause = useCallback(() => {
    const s = stateRef.current;
    if (s.status === 'won' || s.status === 'lost') {
      resetGame(true);
      return;
    }
    const next: GameStatus = s.status === 'playing' ? 'paused' : 'playing';
    s.status = next;
    setStatus(next);
  }, [resetGame]);

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.keys.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.keys.right = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.keys.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.keys.right = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Main game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const draw = () => {
      const s = stateRef.current;

      ctx.fillStyle = '#080808';
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

      // Subtle court baseline
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.strokeRect(0.5, 0.5, LOGICAL_WIDTH - 1, LOGICAL_HEIGHT - 1);

      // Bricks
      for (const brick of s.bricks) {
        if (!brick.alive) continue;
        ctx.fillStyle = brick.color;
        ctx.fillRect(brick.x, brick.y, brick.w, brick.h);
      }

      // Paddle
      ctx.fillStyle = '#FF6B35';
      ctx.fillRect(s.paddleX, LOGICAL_HEIGHT - 30, s.paddleW, s.paddleH);

      // Ball
      ctx.beginPath();
      ctx.arc(s.ballX, s.ballY, s.ballR, 0, Math.PI * 2);
      ctx.fillStyle = '#F5F5F5';
      ctx.fill();
      ctx.closePath();
    };

    const step = () => {
      const s = stateRef.current;

      if (s.status === 'playing') {
        // Paddle movement
        const speed = 7.2;
        if (s.keys.left) s.paddleX -= speed;
        if (s.keys.right) s.paddleX += speed;
        s.paddleX = Math.max(8, Math.min(LOGICAL_WIDTH - s.paddleW - 8, s.paddleX));

        // Ball movement
        s.ballX += s.ballVX;
        s.ballY += s.ballVY;

        // Wall collisions
        if (s.ballX - s.ballR <= 0) {
          s.ballX = s.ballR;
          s.ballVX = Math.abs(s.ballVX);
        } else if (s.ballX + s.ballR >= LOGICAL_WIDTH) {
          s.ballX = LOGICAL_WIDTH - s.ballR;
          s.ballVX = -Math.abs(s.ballVX);
        }

        if (s.ballY - s.ballR <= 0) {
          s.ballY = s.ballR;
          s.ballVY = Math.abs(s.ballVY);
        }

        // Paddle collision
        const paddleTop = LOGICAL_HEIGHT - 30;
        if (
          s.ballVY > 0 &&
          s.ballY + s.ballR >= paddleTop &&
          s.ballY - s.ballR <= paddleTop + s.paddleH &&
          s.ballX >= s.paddleX - s.ballR &&
          s.ballX <= s.paddleX + s.paddleW + s.ballR
        ) {
          const hitOffset =
            (s.ballX - (s.paddleX + s.paddleW / 2)) / (s.paddleW / 2);
          const clampedOffset = Math.max(-0.95, Math.min(0.95, hitOffset));
          const speedMag = Math.hypot(s.ballVX, s.ballVY);
          const angle = clampedOffset * (Math.PI / 3);
          s.ballVX = speedMag * Math.sin(angle);
          s.ballVY = -Math.abs(speedMag * Math.cos(angle));
          s.ballY = paddleTop - s.ballR;
        }

        // Brick collisions
        let remaining = 0;
        for (const brick of s.bricks) {
          if (!brick.alive) continue;
          remaining++;

          const closestX = Math.max(brick.x, Math.min(s.ballX, brick.x + brick.w));
          const closestY = Math.max(brick.y, Math.min(s.ballY, brick.y + brick.h));
          const dx = s.ballX - closestX;
          const dy = s.ballY - closestY;

          if (dx * dx + dy * dy <= s.ballR * s.ballR) {
            brick.alive = false;
            remaining--;
            s.score += 10;
            setScore(s.score);

            if (Math.abs(dx) > Math.abs(dy)) {
              s.ballVX = -s.ballVX;
            } else {
              s.ballVY = -s.ballVY;
            }
            break;
          }
        }

        if (remaining === 0) {
          s.status = 'won';
          setStatus('won');
        }

        // Missed ball
        if (s.ballY - s.ballR > LOGICAL_HEIGHT) {
          s.lives -= 1;
          setLives(s.lives);
          if (s.lives <= 0) {
            s.status = 'lost';
            setStatus('lost');
          } else {
            resetBallAndPaddle();
          }
        }
      }

      draw();
      rafId = window.requestAnimationFrame(step);
    };

    draw();
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (e.pointerType === 'mouse' && e.buttons === 0 && stateRef.current.status !== 'playing') {
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const scaleX = LOGICAL_WIDTH / rect.width;
    const pointerX = (e.clientX - rect.left) * scaleX;
    const s = stateRef.current;
    s.paddleX = Math.max(
      8,
      Math.min(LOGICAL_WIDTH - s.paddleW - 8, pointerX - s.paddleW / 2)
    );
  };

  return (
    <section
      id="playground"
      className="relative w-full border-t border-theme-subtle bg-theme-primary px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader
          index="07"
          eyebrow="Interactive Playground"
          title="BRICK"
          highlight="BREAKER"
          subtitle="Break through the motto — use Arrow Keys / A & D on desktop, or drag / tap controls on mobile."
        />

        <div className="border border-theme-subtle bg-theme-secondary">
          {/* HUD Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-theme-subtle px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-6 font-mono-code text-xs uppercase tracking-wider">
              <div>
                <span className="text-theme-muted mr-2">Score</span>
                <span className="text-[#FF6B35] font-semibold tabular-nums">
                  {String(score).padStart(4, '0')}
                </span>
              </div>
              <div>
                <span className="text-theme-muted mr-2">Lives</span>
                <span className="text-theme-primary font-semibold tabular-nums">
                  {lives}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={togglePlayPause}
                className="inline-flex items-center gap-2 bg-[#F5F5F5] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#080808] transition-colors hover:bg-[#FF6B35]"
              >
                {status === 'playing' ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>{status === 'paused' ? 'Resume' : 'Start Game'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => resetGame(false)}
                aria-label="Restart game"
                className="inline-flex items-center gap-2 border border-theme-subtle px-3.5 py-2 font-mono-code text-xs uppercase tracking-wider text-theme-primary transition-colors hover:border-[#FF6B35] hover:text-[#FF6B35]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Restart</span>
              </button>
            </div>
          </div>

          {/* Responsive Canvas Stage */}
          <div className="relative bg-[#080808]">
            <canvas
              ref={canvasRef}
              width={LOGICAL_WIDTH}
              height={LOGICAL_HEIGHT}
              onPointerDown={handleCanvasPointerMove}
              onPointerMove={handleCanvasPointerMove}
              aria-label="Brick Breaker game canvas spelling Turning Ideas Into Reality"
              className="block w-full h-auto aspect-[7/4] touch-none cursor-crosshair"
            />

            {(status === 'idle' || status === 'paused' || status === 'won' || status === 'lost') && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#080808]/75 backdrop-blur-xs p-6 text-center">
                <span className="font-mono-code text-[11px] uppercase tracking-[0.24em] text-[#FF6B35]">
                  {status === 'won'
                    ? 'Victory'
                    : status === 'lost'
                      ? 'Game Over'
                      : status === 'paused'
                        ? 'Paused'
                        : 'Ready'}
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold uppercase text-[#F5F5F5]">
                  {status === 'won'
                    ? 'All Bricks Cleared!'
                    : status === 'lost'
                      ? `Final Score: ${score}`
                      : status === 'paused'
                        ? 'Game Paused'
                        : 'Turning Ideas Into Reality.'}
                </h3>
                <button
                  type="button"
                  onClick={togglePlayPause}
                  className="mt-6 inline-flex items-center gap-2 bg-[#FF6B35] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#F5F5F5]"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>
                    {status === 'won' || status === 'lost'
                      ? 'Play Again'
                      : status === 'paused'
                        ? 'Resume'
                        : 'Launch Ball'}
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Touch Controls + Accessible Instructions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-theme-subtle px-4 py-3.5 sm:px-6">
            <p className="font-mono-code text-[11px] text-theme-muted">
              Desktop: <span className="text-theme-primary">← / →</span> or{' '}
              <span className="text-theme-primary">A / D</span> or Mouse &bull; Mobile: Drag
              canvas or tap buttons
            </p>

            <div className="flex items-center gap-3 sm:hidden">
              <button
                type="button"
                aria-label="Move paddle left"
                onPointerDown={() => {
                  stateRef.current.keys.left = true;
                }}
                onPointerUp={() => {
                  stateRef.current.keys.left = false;
                }}
                onPointerLeave={() => {
                  stateRef.current.keys.left = false;
                }}
                className="inline-flex h-11 w-16 items-center justify-center border border-theme-subtle bg-theme-primary text-theme-primary active:border-[#FF6B35] active:text-[#FF6B35]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Move paddle right"
                onPointerDown={() => {
                  stateRef.current.keys.right = true;
                }}
                onPointerUp={() => {
                  stateRef.current.keys.right = false;
                }}
                onPointerLeave={() => {
                  stateRef.current.keys.right = false;
                }}
                className="inline-flex h-11 w-16 items-center justify-center border border-theme-subtle bg-theme-primary text-theme-primary active:border-[#FF6B35] active:text-[#FF6B35]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
