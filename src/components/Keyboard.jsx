const ROWS = [
  [
    { label: '`', shift: '~', code: '`' },
    { label: '1', shift: '!', code: '1' },
    { label: '2', shift: '@', code: '2' },
    { label: '3', shift: '#', code: '3' },
    { label: '4', shift: '$', code: '4' },
    { label: '5', shift: '%', code: '5' },
    { label: '6', shift: '^', code: '6' },
    { label: '7', shift: '&', code: '7' },
    { label: '8', shift: '*', code: '8' },
    { label: '9', shift: '(', code: '9' },
    { label: '0', shift: ')', code: '0' },
    { label: '-', shift: '_', code: '-' },
    { label: '=', shift: '+', code: '=' },
    { label: '⌫', code: 'Backspace', width: 'wide' }
  ],
  [
    { label: 'Tab', code: 'Tab', width: 'med' },
    { label: 'Q', code: 'q' },
    { label: 'W', code: 'w' },
    { label: 'E', code: 'e' },
    { label: 'R', code: 'r' },
    { label: 'T', code: 't' },
    { label: 'Y', code: 'y' },
    { label: 'U', code: 'u' },
    { label: 'I', code: 'i' },
    { label: 'O', code: 'o' },
    { label: 'P', code: 'p' },
    { label: '[', shift: '{', code: '[' },
    { label: ']', shift: '}', code: ']' },
    { label: '\\', shift: '|', code: '\\', width: 'med' }
  ],
  [
    { label: 'Caps', code: 'CapsLock', width: 'wide' },
    { label: 'A', code: 'a' },
    { label: 'S', code: 's' },
    { label: 'D', code: 'd' },
    { label: 'F', code: 'f', home: true },
    { label: 'G', code: 'g' },
    { label: 'H', code: 'h' },
    { label: 'J', code: 'j', home: true },
    { label: 'K', code: 'k' },
    { label: 'L', code: 'l' },
    { label: ';', shift: ':', code: ';' },
    { label: "'", shift: '"', code: "'" },
    { label: 'Enter', code: 'Enter', width: 'wide' }
  ],
  [
    { label: 'Shift', code: 'Shift', width: 'xwide' },
    { label: 'Z', code: 'z' },
    { label: 'X', code: 'x' },
    { label: 'C', code: 'c' },
    { label: 'V', code: 'v' },
    { label: 'B', code: 'b' },
    { label: 'N', code: 'n' },
    { label: 'M', code: 'm' },
    { label: ',', shift: '<', code: ',' },
    { label: '.', shift: '>', code: '.' },
    { label: '/', shift: '?', code: '/' },
    { label: 'Shift', code: 'ShiftRight', width: 'xwide' }
  ],
  [
    { label: 'Ctrl', code: 'Control', width: 'med' },
    { label: 'Alt', code: 'Alt', width: 'med' },
    { label: 'Space', code: ' ', width: 'space' },
    { label: 'Alt', code: 'AltRight', width: 'med' },
    { label: 'Ctrl', code: 'ControlRight', width: 'med' }
  ]
];

function isKeyExpected(keyObj, expectedChar) {
  if (!expectedChar) return false;
  if (keyObj.code === expectedChar) return true;
  if (keyObj.code.length === 1 && keyObj.code === expectedChar.toLowerCase()) return true;
  if (keyObj.shift && keyObj.shift === expectedChar) return true;
  if (keyObj.code === 'Shift' && /[A-Z~!@#$%^&*()_+{}|:"<>?]/.test(expectedChar)) return true;
  return false;
}

export default function Keyboard({ expectedChar, lastKey }) {
  return (
    <div className="keyboard-chassis" aria-hidden="true">
      {ROWS.map((row, rowIdx) => (
        <div key={rowIdx} className="keyboard-row">
          {row.map((keyObj) => {
            const expected = isKeyExpected(keyObj, expectedChar);
            const isPressed =
              lastKey &&
              (lastKey.key === keyObj.code ||
                (lastKey.key.length === 1 && lastKey.key.toLowerCase() === keyObj.code) ||
                (keyObj.shift && lastKey.key === keyObj.shift));

            const stateClass = isPressed
              ? lastKey.correct
                ? 'key-hit'
                : 'key-miss'
              : expected
                ? 'key-expected'
                : '';

            const widthClass = keyObj.width ? `key-${keyObj.width}` : '';

            return (
              <div
                key={keyObj.code + keyObj.label}
                className={`keycap ${widthClass} ${stateClass}`}
              >
                {keyObj.shift && <span className="key-shift">{keyObj.shift}</span>}
                <span className="key-main">{keyObj.label}</span>
                {keyObj.home && <span className="key-homing-bar" />}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
