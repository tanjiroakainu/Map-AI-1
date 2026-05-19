import { parseChatBlocks } from '../lib/formatChatMessage';

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-text">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

interface ChatMessageContentProps {
  content: string;
  className?: string;
}

export function ChatMessageContent({ content, className = '' }: ChatMessageContentProps) {
  const blocks = parseChatBlocks(content);

  return (
    <div className={`chat-message-body space-y-2 ${className}`}>
      {blocks.map((block, i) => {
        if (block.type === 'list') {
          return (
            <ul key={i} className="chat-country-list">
              {block.items.map((item, j) => (
                <li key={j}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="m-0 leading-relaxed">
            {renderInline(block.text)}
          </p>
        );
      })}
    </div>
  );
}
