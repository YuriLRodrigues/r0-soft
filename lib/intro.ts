import { REDUCED_MOTION_QUERY } from './reduced-motion'

/**
 * A abertura do hero: na primeira visita da sessão, a logo se forma em metal no meio da tela e depois desliza para o
 * lugar dela no hero. O estado mora no `data-intro` do `<html>`:
 *
 * - sem o atributo: não tem abertura (sem JavaScript, movimento reduzido, já vista na sessão, link com âncora);
 * - `play`: a cortina cobre a página e a entrada do hero espera (`globals.css`);
 * - `done`: a cortina sai e a entrada do hero roda.
 *
 * Quem liga é o script abaixo, no começo do hero, antes da primeira pintura. Se o JavaScript da página não chegar a
 * tempo, o próprio script abre a página em `INTRO_FAILSAFE_MS`: a cortina nunca prende o conteúdo.
 */
export const INTRO_STORAGE_KEY = 'r0-intro-seen'
export const INTRO_FAILSAFE_MS = 6000

export type IntroState = 'play' | 'done'

export const getIntroState = () => document.documentElement.dataset.intro as IntroState | undefined

export const finishIntro = () => {
  document.documentElement.dataset.intro = 'done'
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, '1')
  } catch {
    // Sem sessionStorage (modo privado antigo), a abertura só volta a aparecer na próxima visita.
  }
}

export const INTRO_SCRIPT = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem('${INTRO_STORAGE_KEY}')||location.hash||matchMedia('${REDUCED_MOTION_QUERY}').matches)return;d.dataset.intro='play';setTimeout(function(){if(d.dataset.intro==='play')d.dataset.intro='done'},${INTRO_FAILSAFE_MS})}catch(e){}})()`

/** Tira o atributo quando a abertura acaba: a página volta ao estado de quem nunca teve abertura. */
export const clearIntro = () => {
  delete document.documentElement.dataset.intro
}

/**
 * Avisa que o 0 de metal terminou de se formar. O metal mora no fundo da página (`PageBackdrop`), que o leva do hero
 * até o rodapé; quem espera o aviso é a abertura do hero, para soltar a logo no lugar dela.
 */
export const ZERO_REVEALED_EVENT = 'r0:zero-revealed'

export const announceZeroRevealed = () => {
  window.dispatchEvent(new Event(ZERO_REVEALED_EVENT))
}
