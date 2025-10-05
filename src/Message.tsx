import React from 'react';

interface MessageProps {
  message: string;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  if (!message) return null;
  return (
    <div
      style={{
        marginBottom: 12,
        color: message.includes('thành công') ? 'green' : 'red',
      }}
    >
      {message}
    </div>
  );
};

export default Message;