import {
  limitToLast,
  onValue,
  orderByChild,
  push,
  query,
  ref,
  serverTimestamp,
} from 'firebase/database';
import { auth, db } from './firebase';

export type ChatMessage = {
  id: string;
  uid: string | null;
  author: string;
  text: string;
  sentAt: number;
  deviceId: string;
};

export const DEVICE_ID = 'd-' + Math.random().toString(36).slice(2, 10);

export async function sendMessage(eventId: number, text: string) {
  const user = auth.currentUser;
  if (!user?.email) {
    throw new Error('Sign in to chat');
  }

  await push(ref(db, `chats/${eventId}`), {
    uid: user.uid,
    author: user.email.split('@')[0],
    text,
    sentAt: serverTimestamp(),
    deviceId: DEVICE_ID,
  });
}

export function subscribeToChat(
  eventId: number,
  onMessages: (messages: ChatMessage[]) => void,
  onError: () => void,
) {
  const chatQuery = query(ref(db, `chats/${eventId}`), orderByChild('sentAt'), limitToLast(50));
  return onValue(
    chatQuery,
    (snapshot) => {
      const messages: ChatMessage[] = [];
      snapshot.forEach((child) => {
        const value = child.val();
        if (
          child.key &&
          typeof value.author === 'string' &&
          typeof value.text === 'string' &&
          typeof value.sentAt === 'number' &&
          typeof value.deviceId === 'string'
        ) {
          const { author, text, sentAt, deviceId } = value;
          const uid = typeof value.uid === 'string' ? value.uid : null;
          messages.push({ id: child.key, uid, author, text, sentAt, deviceId });
        }
      });
      onMessages(messages);
    },
    onError,
  );
}
