'use client';

import { HandlerAnswer, AnswerType } from '@/lib/types/game';

interface AnswerHistoryProps {
  answers: HandlerAnswer[];
  maxHeight?: string;
}

const answerLabels: Record<AnswerType, { text: string; color: string; bgColor: string }> = {
  yes: { text: 'YES', color: 'text-white', bgColor: 'bg-justice-blue' },
  no: { text: 'NO', color: 'text-white', bgColor: 'bg-hero-red' },
  unknown: { text: 'どちらともいえない', color: 'text-comic-black', bgColor: 'bg-gray-300' },
  partial: { text: '部分的にそう', color: 'text-comic-black', bgColor: 'bg-comic-yellow' },
};

export function AnswerHistory({ answers, maxHeight = '300px' }: AnswerHistoryProps) {
  if (answers.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 font-body">
        まだ回答がありません
      </div>
    );
  }

  return (
    <div
      className="overflow-y-auto border-4 border-comic-black rounded-lg bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
      style={{ maxHeight }}
    >
      <div className="p-4 space-y-3">
        {answers.map((answer, index) => {
          const { text, color, bgColor } = answerLabels[answer.answer];
          const isCorrect = answer.isCorrectAnswer === true;

          return (
            <div
              key={answer.id}
              className={`
                flex items-center justify-between
                p-3 rounded-lg border-2 border-comic-black
                ${isCorrect ? 'bg-green-100 ring-4 ring-green-500' : 'bg-gray-50'}
              `}
            >
              <span className="text-lg font-body text-gray-600">
                #{index + 1}
              </span>
              <span
                className={`
                  px-4 py-2 rounded-lg font-heading font-black text-xl
                  border-2 border-comic-black
                  ${bgColor} ${color}
                `}
              >
                {text}
              </span>
              {isCorrect && (
                <span className="text-2xl font-heading font-black text-green-600">
                  正解!
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AnswerHistory;
