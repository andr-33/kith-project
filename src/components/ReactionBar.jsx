import { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { REACTIONS } from '../utils/validators';
import { useApp } from '../state/AppContext';

export default function ReactionBar({ post }) {
  const { reactions, currentUser, toggleReaction } = useApp();
  const [pickerOpen, setPickerOpen] = useState(false);
  const containerRef = useRef(null);

  const postReactions = reactions.filter((r) => r.post_id === post.id);
  const myReactionKind = postReactions.find((r) => r.user_id === currentUser?.id)?.kind || null;
  const myReactionMeta = REACTIONS.find((r) => r.kind === myReactionKind);

  // Close picker on click outside or escape
  useEffect(() => {
    if (!pickerOpen) return undefined;

    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setPickerOpen(false);
      }
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape') setPickerOpen(false);
    }

    document.addEventListener('pointerdown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [pickerOpen]);

  function handlePick(kind) {
    toggleReaction(post.id, kind);
    setPickerOpen(false);
  }

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Floating iMessage/WhatsApp style Reaction Bar (revealed on button press) */}
      {pickerOpen && (
        <div
          role="dialog"
          aria-label="Choose a reaction"
          className="absolute left-0 bottom-full mb-3 z-30 flex items-center bg-[#1D1D1F]/95 backdrop-blur-md rounded-full shadow-2xl border border-white/15 px-2.5 py-1.5 gap-1.5 transition-all duration-150 animate-in fade-in zoom-in-95"
        >
          {REACTIONS.map((rx) => {
            const isSelected = myReactionKind === rx.kind;

            return (
              <button
                key={rx.kind}
                type="button"
                onClick={() => handlePick(rx.kind)}
                aria-label={rx.label}
                title={rx.label}
                className={`relative flex items-center justify-center rounded-full transition-transform duration-150 hover:scale-125 active:scale-90 select-none w-11 h-11 text-2xl ${
                  isSelected ? 'bg-white/20 scale-110' : 'hover:bg-white/10'
                }`}
              >
                <span>{rx.emoji}</span>
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-[#0071E3]"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Single Reaction Trigger Button filling its 50% grid column */}
      <button
        type="button"
        onClick={() => setPickerOpen((prev) => !prev)}
        aria-expanded={pickerOpen}
        aria-label={
          myReactionMeta
            ? `Reacted with ${myReactionMeta.label}. Tap to change.`
            : 'Add a reaction'
        }
        className={`w-full min-h-[56px] px-3 rounded-2xl border font-bold text-[18px] sm:text-[19px] inline-flex items-center justify-center gap-2 transition active:scale-[0.98] ${
          myReactionMeta
            ? 'border-2 border-[#0071E3] bg-[#EAF3FE] text-[#000000]'
            : 'border-[#D2D2D7] bg-[#FFFFFF] text-[#000000] hover:bg-[#F5F5F7]'
        }`}
      >
        {myReactionMeta ? (
          <>
            <span aria-hidden="true" className="text-2xl leading-none">
              {myReactionMeta.emoji}
            </span>
            <span className="truncate">{myReactionMeta.label}</span>
          </>
        ) : (
          <>
            <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-[#5A122C]" />
            <span className="truncate">React</span>
          </>
        )}
      </button>
    </div>
  );
}
