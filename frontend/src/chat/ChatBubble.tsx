import type { CSSProperties } from 'react';
import { strings } from '../content/strings';
import { useChat } from './ChatContext';

const PANEL_ID = 'rad-chat-panel';
const PANEL_TITLE_ID = 'rad-chat-panel-title';

const containerStyle: CSSProperties = {
  position: 'fixed',
  right: '1.5rem',
  bottom: '1.5rem',
  zIndex: 1000,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: '0.75rem',
};

const panelStyle: CSSProperties = {
  width: 'min(380px, calc(100vw - 3rem))',
  height: 'min(520px, calc(100vh - 7rem))',
  display: 'flex',
  flexDirection: 'column',
  background: '#ffffff',
  color: '#1a1a1a',
  border: '1px solid #d0d0d0',
  borderRadius: '0.75rem',
  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.18)',
  overflow: 'hidden',
};

const panelHeaderStyle: CSSProperties = {
  margin: 0,
  padding: '0.75rem 1rem',
  fontSize: '1rem',
  fontWeight: 600,
  background: '#0f4beb',
  color: '#ffffff',
};

const panelBodyStyle: CSSProperties = {
  flex: 1,
  padding: '1rem',
  overflowY: 'auto',
};

const buttonStyle: CSSProperties = {
  width: '3.5rem',
  height: '3.5rem',
  borderRadius: '50%',
  border: 'none',
  background: '#0f4beb',
  color: '#ffffff',
  fontSize: '1.5rem',
  lineHeight: 1,
  cursor: 'pointer',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
};

export function ChatBubble(): JSX.Element {
  const { isOpen, toggle } = useChat();
  const buttonLabel = isOpen ? strings.chat.closeButtonLabel : strings.chat.openButtonLabel;

  return (
    <div style={containerStyle}>
      <section
        id={PANEL_ID}
        role="region"
        aria-labelledby={PANEL_TITLE_ID}
        hidden={!isOpen}
        style={isOpen ? panelStyle : undefined}
      >
        <h2 id={PANEL_TITLE_ID} style={panelHeaderStyle}>
          {strings.chat.panelTitle}
        </h2>
        <div style={panelBodyStyle}>
          <p>{strings.chat.panelPlaceholder}</p>
        </div>
      </section>
      <button
        type="button"
        style={buttonStyle}
        aria-label={buttonLabel}
        aria-expanded={isOpen}
        aria-controls={PANEL_ID}
        onClick={toggle}
      >
        <span aria-hidden="true">{isOpen ? '\u00d7' : '\u{1F4AC}'}</span>
      </button>
    </div>
  );
}

export default ChatBubble;
