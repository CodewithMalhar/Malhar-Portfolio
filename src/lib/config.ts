import { writable, type Writable } from 'svelte/store';

export const hamburgerMenuExpanded: Writable<boolean> = writable(false);

export const darkEnabled: Writable<boolean> = writable(false);

export const enableMessageForm = false;

export const USERNAME = 'CodewithMalhar';
export const FULL_NAME = 'Malhar Kulkarni';
export const FIRST_NAME = 'Malhar';
export const LAST_NAME = 'Kulkarni';
export const EMBLEM_NAME = 'MaLHaRK';

export const sourceLink = 'https://github.com/CodewithMalhar/Malhar-Portfolio';

export const imgPreviewLink = `${sourceLink}/raw/main/images/hero.png`;

export const metaDescription =
  'Portfolio of Malhar Kulkarni, a Computer Engineering graduate working with Java, Spring Boot, SQL and the MERN stack.';
