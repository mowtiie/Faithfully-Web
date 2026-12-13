export const letterStore = {};
export const chapterMeta = {};
export const chapterList = [];

const NUMBER_WORDS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];

export function chapterEyebrow(number) {
    return 'Chapter ' + (NUMBER_WORDS[number - 1] || number);
}
