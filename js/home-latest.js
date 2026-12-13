import { authMode, onAuthChange } from './auth.js';
import { db } from './firebase.js';
import { MOCK_CARDS, MOCK_VOICE } from './data/mock.js';

let unsubs = [];

function show(id, title) {
    const link = document.getElementById(id);
    link.hidden = title === null;
    link.querySelector('.latest-title').textContent = title || '';
}

// Letters without a date are left out, because Firestore skips documents missing the ordered field.
function watch(collection, field, id, titleOf) {
    unsubs.push(db.collection(collection)
        .orderBy(field, 'desc')
        .limit(1)
        .onSnapshot(snapshot => {
            show(id, snapshot.empty ? null : titleOf(snapshot.docs[0].data()));
        }, err => {
            console.error(err);
            show(id, null);
        }));
}

function watchLatest(mode) {
    unsubs.forEach(unsub => unsub());
    unsubs = [];
    show('latestLetter', null);
    show('latestVoice', null);

    if (mode !== 'authed') {
        show('latestLetter', MOCK_CARDS[0].title);
        show('latestVoice', MOCK_VOICE[0].caption);
        return;
    }

    watch('cards', 'date', 'latestLetter', card => card.title || 'Untitled letter');
    watch('voice', 'createdAt', 'latestVoice', clip => clip.caption || 'Voice message');
}

export function initHomeLatest() {
    onAuthChange(watchLatest);
}
