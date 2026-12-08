import { useMemo, useState } from 'react';
import { VOCAB_BANK, VOCAB_TAGS } from '../data/vocab';
import { loadProgress, setVocabStatus } from '../lib/progress';
import type { VocabStatus } from '../types';

export function VocabPage() {
  const [progress, setProgress] = useState(loadProgress);
  const [tag, setTag] = useState('all');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mode, setMode] = useState<'flash' | 'list'>('flash');

  const filtered = useMemo(() => {
    if (tag === 'all') return VOCAB_BANK;
    return VOCAB_BANK.filter((v) => v.tags.includes(tag));
  }, [tag]);

  const current = filtered[index] ?? filtered[0];

  const stats = useMemo(() => {
    const known = VOCAB_BANK.filter((v) => progress.vocab[v.id] === 'known').length;
    const learning = VOCAB_BANK.filter((v) => progress.vocab[v.id] === 'learning').length;
    return { known, learning, total: VOCAB_BANK.length };
  }, [progress]);

  function changeTag(next: string) {
    setTag(next);
    setIndex(0);
    setFlipped(false);
  }

  function mark(status: VocabStatus) {
    if (!current) return;
    setProgress(setVocabStatus(current.id, status));
    setFlipped(false);
    setIndex((i) => (i + 1) % Math.max(filtered.length, 1));
  }

  function go(delta: number) {
    setFlipped(false);
    setIndex((i) => {
      const len = filtered.length || 1;
      return (i + delta + len) % len;
    });
  }

  return (
    <div className="page">
      <p className="eyebrow">Từ vựng mở rộng</p>
      <h1>Học từ mới</h1>
      <p className="lede">
        30 từ cho Frontend Dev làm website (feature, deploy, feedback…). Flashcard hoặc danh sách;
        đánh dấu Đang học / Đã thuộc.
      </p>

      <section className="stats">
        <div className="stat">
          <p className="stat__label">Tổng từ</p>
          <p className="stat__value">{stats.total}</p>
        </div>
        <div className="stat">
          <p className="stat__label">Đang học</p>
          <p className="stat__value">{stats.learning}</p>
        </div>
        <div className="stat">
          <p className="stat__label">Đã thuộc</p>
          <p className="stat__value">{stats.known}</p>
        </div>
        <div className="stat">
          <p className="stat__label">Còn lại</p>
          <p className="stat__value">{stats.total - stats.known - stats.learning}</p>
        </div>
      </section>

      <div className="quiz__actions">
        <button
          type="button"
          className={`btn ${mode === 'flash' ? 'btn--primary' : 'btn--ghost'}`}
          onClick={() => setMode('flash')}
        >
          Flashcard
        </button>
        <button
          type="button"
          className={`btn ${mode === 'list' ? 'btn--primary' : 'btn--ghost'}`}
          onClick={() => setMode('list')}
        >
          Danh sách
        </button>
      </div>

      <div className="tag-row" role="group" aria-label="Lọc chủ đề">
        {VOCAB_TAGS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`choice${tag === t.id ? ' choice--selected' : ''}`}
            onClick={() => changeTag(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {mode === 'flash' && current && (
        <section className="panel flash-panel">
          <p className="panel__hint">
            Thẻ {Math.min(index + 1, filtered.length)}/{filtered.length}
            {progress.vocab[current.id] ? ` · ${labelStatus(progress.vocab[current.id])}` : ''}
          </p>
          <button
            type="button"
            className={`flash-card${flipped ? ' flash-card--flipped' : ''}`}
            onClick={() => setFlipped((f) => !f)}
          >
            {!flipped ? (
              <>
                <p className="flash-card__word">{current.word}</p>
                <p className="flash-card__meta">
                  {current.pos}
                  {current.phonetic ? ` · ${current.phonetic}` : ''}
                </p>
                <p className="panel__hint">Chạm để xem nghĩa</p>
              </>
            ) : (
              <>
                <p className="flash-card__meaning">{current.meaningVi}</p>
                <p>
                  <strong>{current.example}</strong>
                </p>
                <p className="panel__hint">{current.exampleVi}</p>
                {current.tip && <p className="quiz-item__explain">Tip: {current.tip}</p>}
              </>
            )}
          </button>
          <div className="quiz__actions">
            <button type="button" className="btn btn--ghost" onClick={() => go(-1)}>
              Trước
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => mark('learning')}>
              Đang học
            </button>
            <button type="button" className="btn btn--primary" onClick={() => mark('known')}>
              Đã thuộc
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => go(1)}>
              Sau
            </button>
          </div>
        </section>
      )}

      {mode === 'list' && (
        <section className="panel">
          <ul className="vocab-list">
            {filtered.map((v) => (
              <li key={v.id} className="vocab-list__item">
                <div>
                  <h3>
                    {v.word}{' '}
                    <span className="meta">
                      {v.pos}
                      {progress.vocab[v.id] ? ` · ${labelStatus(progress.vocab[v.id])}` : ''}
                    </span>
                  </h3>
                  <p>{v.meaningVi}</p>
                  <p className="meta">{v.example}</p>
                </div>
                <div className="quiz__actions">
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => setProgress(setVocabStatus(v.id, 'learning'))}
                  >
                    Đang học
                  </button>
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => setProgress(setVocabStatus(v.id, 'known'))}
                  >
                    Đã thuộc
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function labelStatus(status: VocabStatus): string {
  if (status === 'known') return 'Đã thuộc';
  if (status === 'learning') return 'Đang học';
  return 'Mới';
}
