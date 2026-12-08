import { authService, AuthUser } from './auth';
import { ShopManager, SHOP_ITEMS } from './shop';
import { describeReward } from './mini-tier';
import Phaser from 'phaser';
import './style.css';
import './minigame.css';
import { createStartIntro } from './start-intro';
import { createRunReady } from './run-ready';
import { RunnerModel, RULES, TERRAIN } from './model';
import { TutorialRunnerModel, TUTORIAL_STEPS, type TutorialStep } from './tutorial-scenario';
import { Background } from './background';
import { CameoLayer, CAMEO_ATLAS } from './cameo';
import { FOOD_ART, FOOD_DISPLAY_SIZE } from './food-art';
import { StickerGame, MINI_RULES, CHARACTERS, type Character } from './sticker-game';
import { SlottedMiniGame, ROSTER, DEV_ROSTER, type RosterEntry } from './mini-roster';
import { RakkoGame } from './rakko-game';
import { renderRakko } from './rakko-panel';
import { UsagiGame } from './usagi-game';
import { WeedGame } from './weed-game';
import { mountWeedPanel, renderWeedPanel } from './weed-panel';
import { mountUsagiPanel, renderUsagiPanel } from './usagi-panel';
import { KaniGame } from './kani-game';
import { mountKaniPanel, renderKaniPanel } from './kani-panel';
import { ShisaGame, type ShisaTopping } from './shisa-game';
import { mountShisaPanel, renderShisaPanel } from './shisa-panel';
import { KurimanjuGame } from './kurimanju-game';
import { renderKurimanju } from './kurimanju-panel';
import { MONSTER_HEIGHT, MONSTER_WIDTH, monsterX, smoothGap, chaseMarkerPercent } from './presentation';
let displayGap = RULES.initialGap;

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const ATLAS = 'game-art';
const EVENT_ATLAS = 'event-art';
const OBSTACLE_ATLAS = 'meadow-obstacles';
const FOOD_ATLAS = 'food-art';
const TERRAIN_ATLAS = 'terrain-art';
const HULA_RUN = 'momonga-hula-run';
const HULA_BASE = 'momonga-hula-base', HULA_CROUCH = 'momonga-hula-crouch', HULA_GLIDE = 'momonga-hula-glide';
const HULA_TEXTURES = [HULA_RUN, HULA_BASE, HULA_CROUCH, HULA_GLIDE];

const CHIIKAWA_RUN = 'momonga-chiikawa-run';
const CHIIKAWA_BASE = 'momonga-chiikawa-base', CHIIKAWA_CROUCH = 'momonga-chiikawa-crouch', CHIIKAWA_GLIDE = 'momonga-chiikawa-glide';
const CHIIKAWA_TEXTURES = [CHIIKAWA_RUN, CHIIKAWA_BASE, CHIIKAWA_CROUCH, CHIIKAWA_GLIDE];

const HACHIWARE_RUN = 'momonga-hachiware-run';
const HACHIWARE_BASE = 'momonga-hachiware-base', HACHIWARE_CROUCH = 'momonga-hachiware-crouch', HACHIWARE_GLIDE = 'momonga-hachiware-glide';
const HACHIWARE_TEXTURES = [HACHIWARE_RUN, HACHIWARE_BASE, HACHIWARE_CROUCH, HACHIWARE_GLIDE];

const USAGI_RUN = 'momonga-usagi-kigurumi-run';
const USAGI_BASE = 'momonga-usagi-kigurumi-base', USAGI_CROUCH = 'momonga-usagi-kigurumi-crouch', USAGI_GLIDE = 'momonga-usagi-kigurumi-glide';
const USAGI_TEXTURES = [USAGI_RUN, USAGI_BASE, USAGI_CROUCH, USAGI_GLIDE];

const DEKATSUYO_RUN = 'momonga-dekatsuyo-run';
const DEKATSUYO_BASE = 'momonga-dekatsuyo-base', DEKATSUYO_CROUCH = 'momonga-dekatsuyo-crouch', DEKATSUYO_GLIDE = 'momonga-dekatsuyo-glide';
const DEKATSUYO_TEXTURES = [DEKATSUYO_RUN, DEKATSUYO_BASE, DEKATSUYO_CROUCH, DEKATSUYO_GLIDE];

const ANOKO_RUN = 'momonga-anoko-run';
const ANOKO_BASE = 'momonga-anoko-base', ANOKO_CROUCH = 'momonga-anoko-crouch', ANOKO_GLIDE = 'momonga-anoko-glide';
const ANOKO_TEXTURES = [ANOKO_RUN, ANOKO_BASE, ANOKO_CROUCH, ANOKO_GLIDE];

const MAGICAL_RUN = 'momonga-magical-run';
const MAGICAL_BASE = 'momonga-magical-base', MAGICAL_CROUCH = 'momonga-magical-crouch', MAGICAL_GLIDE = 'momonga-magical-glide';
const MAGICAL_TEXTURES = [MAGICAL_RUN, MAGICAL_BASE, MAGICAL_CROUCH, MAGICAL_GLIDE];

const MAGICAL_DARK_RUN = 'momonga-magical-dark-run';
const MAGICAL_DARK_BASE = 'momonga-magical-dark-base', MAGICAL_DARK_CROUCH = 'momonga-magical-dark-crouch', MAGICAL_DARK_GLIDE = 'momonga-magical-dark-glide';
const MAGICAL_DARK_TEXTURES = [MAGICAL_DARK_RUN, MAGICAL_DARK_BASE, MAGICAL_DARK_CROUCH, MAGICAL_DARK_GLIDE];

const SUPER_MAGICAL_RUN = 'momonga-super-magical-run';
const SUPER_MAGICAL_BASE = 'momonga-super-magical-base', SUPER_MAGICAL_CROUCH = 'momonga-super-magical-crouch', SUPER_MAGICAL_GLIDE = 'momonga-super-magical-glide';
const SUPER_MAGICAL_TEXTURES = [SUPER_MAGICAL_RUN, SUPER_MAGICAL_BASE, SUPER_MAGICAL_CROUCH, SUPER_MAGICAL_GLIDE];

const SMALL_MONSTER_RUN = 'momonga-small-monster-run';
const SMALL_MONSTER_BASE = 'momonga-small-monster-base', SMALL_MONSTER_CROUCH = 'momonga-small-monster-crouch', SMALL_MONSTER_GLIDE = 'momonga-small-monster-glide';
const SMALL_MONSTER_TEXTURES = [SMALL_MONSTER_RUN, SMALL_MONSTER_BASE, SMALL_MONSTER_CROUCH, SMALL_MONSTER_GLIDE];
const SIREN_RUN = 'momonga-siren-run';
const SIREN_BASE = 'momonga-siren-base', SIREN_CROUCH = 'momonga-siren-crouch', SIREN_GLIDE = 'momonga-siren-glide';
const SIREN_TEXTURES = [SIREN_RUN, SIREN_BASE, SIREN_CROUCH, SIREN_GLIDE];

const KUROMI_RUN = 'momonga-kuromi-run';
const KUROMI_BASE = 'momonga-kuromi-base', KUROMI_CROUCH = 'momonga-kuromi-crouch', KUROMI_GLIDE = 'momonga-kuromi-glide';
const KUROMI_TEXTURES = [KUROMI_RUN, KUROMI_BASE, KUROMI_CROUCH, KUROMI_GLIDE];

const BAT_RUN = 'momonga-bat-run';
const BAT_BASE = 'momonga-bat-base', BAT_CROUCH = 'momonga-bat-crouch', BAT_GLIDE = 'momonga-bat-glide';
const BAT_TEXTURES = [BAT_RUN, BAT_BASE, BAT_CROUCH, BAT_GLIDE];

type TestSkinType = 'none' | 'kuromi' | 'chiikawa' | 'hachiware' | 'usagi' | 'small-monster' | 'siren' | 'bat' | 'dekatsuyo' | 'anoko' | 'magical' | 'magical-dark' | 'super-magical' | 'hula';
let currentTestSkin: TestSkinType = 'none';
let hulaArtFailed = false;
let chiikawaArtFailed = false;
let hachiwareArtFailed = false;
let usagiArtFailed = false;
let smallMonsterArtFailed = false;
let sirenArtFailed = false;
let kuromiArtFailed = false;
let batArtFailed = false;
let dekatsuyoArtFailed = false;
let anokoArtFailed = false;
let magicalArtFailed = false;
let magicalDarkArtFailed = false;
let superMagicalArtFailed = false;

const hulaToggle = $<HTMLButtonElement>('hula-skin-toggle');
const hulaStatus = $('hula-skin-status');
function setSkinToggleState(type: TestSkinType, message?: string) {
  currentTestSkin = type;
  const isEnabled = type !== 'none';
  if (hulaToggle) {
    hulaToggle.setAttribute('aria-pressed', String(isEnabled));
    const skinLabel = type === 'super-magical' ? '초매지컬 파워업' : type === 'magical-dark' ? '매지컬 차지 다크모드' : type === 'magical' ? '매지컬 차지' : type === 'anoko' ? '아노코 인형옷' : type === 'dekatsuyo' ? '데카츠요 인형옷' : type === 'usagi' ? '우사기 인형옷' : type === 'hula' ? '인어섬의 비밀' : '기본';
    hulaToggle.setAttribute('aria-label', `테스트 스킨: ${skinLabel}. 더블클릭으로 전환`);
    hulaToggle.textContent = type === 'super-magical' ? '💜' : type === 'magical-dark' ? '🖤' : type === 'magical' ? '✨' : type === 'anoko' ? '🐊' : type === 'dekatsuyo' ? '😈' : type === 'usagi' ? '🐰' : type === 'hula' ? '🌺' : '↓';
  }
  if (hulaStatus) {
    hulaStatus.hidden = false;
    hulaStatus.textContent = message ?? (type === 'super-magical' ? '초매지컬 파워업 테스트 스킨 장착!' : type === 'magical-dark' ? '매지컬 차지 다크모드 테스트 스킨 장착!' : type === 'magical' ? '매지컬 차지 테스트 스킨 장착!' : type === 'anoko' ? '아노코 인형옷 테스트 스킨 장착!' : type === 'dekatsuyo' ? '데카츠요 인형옷 테스트 스킨 장착!' : type === 'usagi' ? '우사기 인형옷 테스트 스킨 장착!' : type === 'hula' ? '인어섬의 비밀 스킨 테스트 장착!' : '기본 달리기로 돌아왔어요');
  }
  updateHomeHeroDisplay();
}
if (hulaToggle) {
  hulaToggle.addEventListener('dblclick', e => {
    e.preventDefault(); e.stopPropagation();
    if (home.hidden || preparing || intro.active || ready.active || devActive) return;
    // 순환 토글: none -> usagi -> dekatsuyo -> anoko -> magical -> magical-dark -> super-magical -> hula -> none
    if (currentTestSkin === 'none') {
      if (usagiArtFailed) { setSkinToggleState('none', '우사기 스킨 이미지를 불러오지 못했어요.'); return; }
      setSkinToggleState('usagi');
    } else if (currentTestSkin === 'usagi') {
      if (dekatsuyoArtFailed) { setSkinToggleState('none', '데카츠요 스킨 이미지를 불러오지 못했어요.'); return; }
      setSkinToggleState('dekatsuyo');
    } else if (currentTestSkin === 'dekatsuyo') {
      if (anokoArtFailed) { setSkinToggleState('none', '아노코 스킨 이미지를 불러오지 못했어요.'); return; }
      setSkinToggleState('anoko');
    } else if (currentTestSkin === 'anoko') {
      if (magicalArtFailed) { setSkinToggleState('none', '매지컬 차지 스킨 이미지를 불러오지 못했어요.'); return; }
      setSkinToggleState('magical');
    } else if (currentTestSkin === 'magical') {
      if (magicalDarkArtFailed) { setSkinToggleState('none', '매지컬 차지 다크모드 스킨 이미지를 불러오지 못했어요.'); return; }
      setSkinToggleState('magical-dark');
    } else if (currentTestSkin === 'magical-dark') {
      if (superMagicalArtFailed) { setSkinToggleState('none', '초매지컬 스킨 이미지를 불러오지 못했어요.'); return; }
      setSkinToggleState('super-magical');
    } else if (currentTestSkin === 'super-magical') {
      if (hulaArtFailed) { setSkinToggleState('none'); return; }
      setSkinToggleState('hula');
    } else {
      setSkinToggleState('none');
    }
    dropFocus();
  });
}
let model = new RunnerModel(), game: Phaser.Game | null = null, best = 0, accumulator = 0, crouchHeld = false, lastPhase = '';
let mini: SlottedMiniGame | null = null, encounterId: number | null = null, miniViewKey = '', lastMiniGameIndex: number | null = null;
try { best = Number(localStorage.getItem('little-escape-best') || 0); } catch { /* optional */ }
const overlay = $('overlay'), start = $('start'), pause = $<HTMLButtonElement>('pause');
const home = $('home-screen'), play = $('play-screen');
const introSwitches = [$('show-intro'), $('overlay-show-intro')];
let showIntro = true;
for (const button of introSwitches) button.addEventListener('click', () => {
  showIntro = !showIntro;
  for (const peer of introSwitches) peer.setAttribute('aria-checked', String(showIntro));
});
// This dedicated game page owns Tab in every screen, including modal focus traps.
// Keyboard never selects or presses buttons: arrows and Enter lose their default action everywhere
// (the game's own key handler below still sees them), and no code moves focus onto a button.
const dropFocus = () => (document.activeElement as HTMLElement | null)?.blur?.();
window.addEventListener('keydown', e => {
  if (e.key === 'Tab' || e.code === 'Tab') {
    // Only block Tab in start intro or active gameplay/stage
    const inGame = !play.hidden || intro.active || ready.active;
    if (inGame) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    // Main/Home screen and modals allow natural Tab focus for forms and buttons
    return;
  }
  const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement;
  if (e.code === 'Enter' || e.code === 'NumpadEnter' || (!typing && e.code.startsWith('Arrow'))) e.preventDefault();
}, { capture: true });
const loading = document.createElement('div');
loading.setAttribute('role', 'status'); loading.textContent = '모몽가가 숲으로 가는 중…';
Object.assign(loading.style, { position: 'absolute', inset: '0', display: 'grid', placeItems: 'center', background: '#fffdf6', color: '#624b4b', zIndex: '20', fontSize: '18px' });
const intro = createStartIntro(beginRun);
const ready = createRunReady();
let preparing = false;
let sceneReady = false;
function armStart() {
  if (!preparing) return;
  preparing = false;
  ready.start(() => {
    release(); releaseJump(); accumulator = 0;
    model.start(); updateHud(); dropFocus();
  });
}
function begin() {
  if (intro.active || ready.active || preparing) return;
  if (showIntro) {
    release(); releaseJump(); model.pause(); mini?.pause(); game?.loop.sleep();
    if (mini) { mini = null; encounterId = null; updateMini(); }
    intro.start();
  } else beginRun();
}
let isTutorialMode = false;
let tutorialStepActive: TutorialStep | null = null;
const tutorialGuide = $('tutorial-guide');
const tutorialStepTitle = $('tutorial-step-title');
const tutorialStepMsg = $('tutorial-step-msg');
const tutorialActionPrompt = $('tutorial-action-prompt');
const tutorialActionKey = $('tutorial-action-key');
const tutorialNextBtn = $('tutorial-next-btn');
const btnHomeTutorial = $('home-tutorial');

function showTutorialStep(step: TutorialStep) {
  tutorialStepActive = step;
  if (!tutorialGuide) return;
  tutorialStepTitle.textContent = step.title;
  tutorialStepMsg.textContent = step.message;
  if (step.actionKey) {
    tutorialActionPrompt.hidden = false;
    tutorialActionKey.textContent = step.actionKey;
  } else {
    tutorialActionPrompt.hidden = true;
  }
  tutorialGuide.hidden = false;
  // Pause runner for reading
  if (model.phase === 'running') {
    model.pause();
    release();
    releaseJump();
  }
}

function closeTutorialStep() {
  if (tutorialGuide) tutorialGuide.hidden = true;
  tutorialStepActive = null;
  if (model.phase === 'paused') {
    model.start();
    accumulator = 0;
  }
}

tutorialNextBtn?.addEventListener('click', () => {
  const requiredAction = tutorialStepActive?.expectedAction;
  closeTutorialStep();
  if (requiredAction && ['jump', 'double_jump', 'glide', 'drop'].includes(requiredAction)) {
    jumpButton.classList.add('held');
    model.crouch = crouchHeld;
    model.jump();
  } else if (requiredAction === 'crouch') {
    crouchHeld = true;
    model.crouch = true;
    crouchButton.classList.add('held');
  }
});

function beginTutorial() {
  isTutorialMode = true;
  mini = null; encounterId = null; miniViewKey = ''; updateMini();
  model = new TutorialRunnerModel();
  accumulator = 0; crouchHeld = false; lastPhase = ''; preparing = true;
  home.hidden = true; play.hidden = false; displayGap = model.gap; release(); releaseJump();
  if (!game) { play.appendChild(loading); game = new Phaser.Game({ type: Phaser.AUTO, width: 1120, height: 630, parent: 'game', backgroundColor: '#edf4e7', scene: RunnerScene, render: { antialias: true }, audio: { noAudio: true }, scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH } }); }
  else { game.loop.wake(); if (sceneReady) armStart(); }
  requestAnimationFrame(() => game?.scale.refresh());
  updateHud(); play.scrollIntoView({ block: 'center' });
}

btnHomeTutorial?.addEventListener('click', () => {
  beginTutorial();
});

function beginRun() {
  isTutorialMode = false;
  if (tutorialGuide) tutorialGuide.hidden = true;
  mini = null; encounterId = null; miniViewKey = ''; lastMiniGameIndex = null; updateMini();
  model = new RunnerModel(Date.now(), true, { coins: true, foodFreeDistance: 30, separateSpawns: true }); accumulator = 0; crouchHeld = false; lastPhase = ''; preparing = true;
  home.hidden = true; play.hidden = false; displayGap = model.gap; release(); releaseJump();
  if (!game) { play.appendChild(loading); game = new Phaser.Game({ type: Phaser.AUTO, width: 1120, height: 630, parent: 'game', backgroundColor: '#edf4e7', scene: RunnerScene, render: { antialias: true }, audio: { noAudio: true }, scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH } }); }
  else { game.loop.wake(); if (sceneReady) armStart(); }
  requestAnimationFrame(() => game?.scale.refresh());
  updateHud(); play.scrollIntoView({ block: 'center' });
}
function togglePause() {
  if (ready.active) { ready.pause(); return; }
  if (mini) { if (mini.paused) mini.resume(); else { mini.release(); mini.pause(); } release(); releaseJump(); accumulator = 0; updateMini(); if (!play.hidden) updateHud(); return; }
  if (play.hidden) return;
  if (model.phase === 'running') { model.pause(); release(); releaseJump(); } else if (model.phase === 'paused') { model.start(); accumulator = 0; }
  updateHud();
}
function endOverlay() {
  const over = model.phase === 'over';
  $('pause-home').hidden = false;
  if (isTutorialMode) {
    $('modal-kicker').textContent = '튜토리얼 완료!';
    $('modal-title').textContent = '도주 훈련 수료!';
    $('modal-copy').textContent = '기본 조작부터 도주 규칙까지 모두 배웠어요. 이제 실전에 도전해 보세요!';
    $('result').hidden = false;
    $('result-stats').hidden = true;
    $('result-custom-text').hidden = false;
    $('result-custom-text').textContent = '데카츠요를 피해 끝까지 도망쳐 보세요!';
    start.textContent = '실전 달리기 시작';
    return;
  }
  $('modal-kicker').textContent = over ? '한 번 더 달려볼까요?' : '모몽가도 잠깐 쉬어요';
  $('modal-title').textContent = over ? '앗, 붙잡혔다!' : '잠깐 쉬어 가요.';
  $('modal-copy').textContent = over ? '다음에는 조금 더 멀리 갈 수 있을 거예요.' : '준비되면 다시 달려요.';
  $('result').hidden = !over;
  if (over) {
    $('result-stats').hidden = false;
    $('result-custom-text').hidden = true;
    $('result-dist').textContent = String(Math.floor(model.distance));
    $('result-best').textContent = String(best);
    $('result-coin').textContent = String(model.coins);
  }
  if (over && model.coins > 0) {
    authService.addCoins(model.coins);
  }
  start.textContent = over ? '다시 달리기' : '계속 달리기';
}
function updateHud() {
  $('stamina-fill').style.width = `${model.stamina}%`;
  $('stamina-fill').style.background = model.stamina < 25 ? '#e59992' : '#8bbf90';
  $('distance').textContent = String(Math.floor(model.distance));
  $('coin-count').textContent = String(model.coins);
  const gapFraction = (chaseMarkerPercent(model.phase === 'over' ? model.gap : displayGap) - 8) / 84;
  const chaserPercent = 100 - 92 * gapFraction;
  $('gap-fill').style.left = `${chaserPercent}%`; $('gap-fill').style.width = `${100 - chaserPercent}%`;
  $('gap-fill').style.background = model.gap < 12 ? '#ed9b8c' : '#9acbad';
  $('chase-monster').style.left = `${chaserPercent}%`;
  // Gameplay contains gauges, not tutorial prompts or obstacle labels.
  $('status').hidden = true; $('status').textContent = '';
  pause.disabled = model.phase === 'ready' || model.phase === 'over'; pause.classList.toggle('paused', model.phase === 'paused' || !!mini?.paused);
  play.classList.toggle('is-running', model.phase === 'running');
  pause.setAttribute('aria-label', model.phase === 'paused' || mini?.paused ? '계속하기' : '일시정지');
  if (lastPhase !== model.phase) {
    if (model.phase === 'over') {
      const currentRunDist = Math.floor(model.distance);
      best = Math.max(best, currentRunDist);
      try { localStorage.setItem('little-escape-best', String(best)); } catch { /* optional */ }
      if (authService.isAuthenticated()) {
        authService.updateHighScore(currentRunDist);
      }
    }
    overlay.hidden = model.phase === 'ready' || model.phase === 'running' || model.phase === 'minigame' || (isTutorialMode && !!tutorialStepActive);
    if (model.phase === 'paused' || model.phase === 'over') {
      if (!(isTutorialMode && tutorialStepActive && model.phase === 'paused')) {
        endOverlay();
      }
    }
    lastPhase = model.phase;
  }
}
class RunnerScene extends Phaser.Scene {
  private g!: Phaser.GameObjects.Graphics;
  private hero!: Phaser.GameObjects.Image;
  private chaser!: Phaser.GameObjects.Image;
  private pool: Phaser.GameObjects.Image[] = [];
  private cursor = 0;
  private loadFailed = false;
  private world!: Phaser.GameObjects.Container;
  private playfield!: Phaser.GameObjects.Container;
  private cameraLift = 0;
  private bg = new Background(this);
  private cameos!: CameoLayer;
  preload() {
    this.load.on('progress', (p: number) => { loading.textContent = `모몽가가 숲으로 가는 중… ${Math.round(p * 100)}%`; });
    this.load.on('loaderror', (file: { key: string }) => {
      if (HULA_TEXTURES.includes(file.key)) { hulaArtFailed = true; return; }
      if (CHIIKAWA_TEXTURES.includes(file.key)) { chiikawaArtFailed = true; return; }
      if (HACHIWARE_TEXTURES.includes(file.key)) { hachiwareArtFailed = true; return; }
      if (USAGI_TEXTURES.includes(file.key)) { usagiArtFailed = true; return; }
      if (DEKATSUYO_TEXTURES.includes(file.key)) { dekatsuyoArtFailed = true; return; }
      if (ANOKO_TEXTURES.includes(file.key)) { anokoArtFailed = true; return; }
      if (MAGICAL_TEXTURES.includes(file.key)) { magicalArtFailed = true; return; }
      if (MAGICAL_DARK_TEXTURES.includes(file.key)) { magicalDarkArtFailed = true; return; }
      if (SUPER_MAGICAL_TEXTURES.includes(file.key)) { superMagicalArtFailed = true; return; }
      if (SMALL_MONSTER_TEXTURES.includes(file.key)) { smallMonsterArtFailed = true; return; }
      if (SIREN_TEXTURES.includes(file.key)) { sirenArtFailed = true; return; }
      if (KUROMI_TEXTURES.includes(file.key)) { kuromiArtFailed = true; return; }
      if (BAT_TEXTURES.includes(file.key)) { batArtFailed = true; return; }
      if (!Background.owns(file.key) && file.key !== CAMEO_ATLAS) this.loadFailed = true;
    }); // background, cameo and test-skin art are optional
    Background.preload(this);
    this.load.atlas(ATLAS, '/assets/game-atlas.webp', '/assets/game-atlas.json');
    this.load.atlas(EVENT_ATLAS, '/assets/event-atlas.webp', '/assets/event-atlas.json');
    this.load.atlas(OBSTACLE_ATLAS, '/assets/meadow-obstacles.webp', '/assets/meadow-obstacles.json');
    this.load.atlas(TERRAIN_ATLAS, '/assets/terrain-water.webp', '/assets/terrain-water.json');
    this.load.atlas(CAMEO_ATLAS, '/assets/cameo-atlas.webp', '/assets/cameo-atlas.json');
    this.load.atlas(FOOD_ATLAS, '/assets/food-atlas.webp', '/assets/food-atlas.json');
    this.load.spritesheet('coin-spin', '/assets/coin-spin.webp', { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('coin-gold-spin', '/assets/coin-gold-spin.webp', { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet(HULA_RUN, '/assets/momonga-hula-run.webp', { frameWidth: 256, frameHeight: 224 });
    this.load.image(HULA_BASE, '/assets/momonga-hula-base.webp');
    this.load.image(HULA_GLIDE, '/assets/momonga-hula-glide.webp');
    this.load.spritesheet(HULA_CROUCH, '/assets/momonga-hula-crouch.webp', { frameWidth: 192, frameHeight: 72 });
    this.load.spritesheet(CHIIKAWA_RUN, '/assets/momonga-chiikawa-run.webp', { frameWidth: 256, frameHeight: 224 });
    this.load.image(CHIIKAWA_BASE, '/assets/momonga-chiikawa-base.webp');
    this.load.image(CHIIKAWA_GLIDE, '/assets/momonga-chiikawa-glide.webp');
    this.load.spritesheet(CHIIKAWA_CROUCH, '/assets/momonga-chiikawa-crouch.webp', { frameWidth: 192, frameHeight: 72 });
    this.load.spritesheet(HACHIWARE_RUN, '/assets/momonga-hachiware-run.webp', { frameWidth: 256, frameHeight: 224 });
    this.load.image(HACHIWARE_BASE, '/assets/momonga-hachiware-base.webp');
    this.load.image(HACHIWARE_GLIDE, '/assets/momonga-hachiware-glide.webp');
    this.load.spritesheet(HACHIWARE_CROUCH, '/assets/momonga-hachiware-crouch.webp', { frameWidth: 192, frameHeight: 72 });
    this.load.spritesheet(USAGI_RUN, '/assets/momonga-usagi-kigurumi-run.webp', { frameWidth: 256, frameHeight: 224 });
    this.load.image(USAGI_BASE, '/assets/momonga-usagi-kigurumi-base.webp');
    this.load.image(USAGI_GLIDE, '/assets/momonga-usagi-kigurumi-glide.webp');
    this.load.spritesheet(USAGI_CROUCH, '/assets/momonga-usagi-kigurumi-crouch.webp', { frameWidth: 192, frameHeight: 84 });
    this.load.spritesheet(DEKATSUYO_RUN, '/assets/momonga-dekatsuyo-run.webp', { frameWidth: 256, frameHeight: 224 });
    this.load.image(DEKATSUYO_BASE, '/assets/momonga-dekatsuyo-base.webp');
    this.load.image(DEKATSUYO_GLIDE, '/assets/momonga-dekatsuyo-glide.webp');
    this.load.spritesheet(DEKATSUYO_CROUCH, '/assets/momonga-dekatsuyo-crouch.webp', { frameWidth: 192, frameHeight: 72 });
    this.load.spritesheet(ANOKO_RUN, '/assets/momonga-anoko-run.webp', { frameWidth: 256, frameHeight: 224 });
    this.load.image(ANOKO_BASE, '/assets/momonga-anoko-base.webp');
    this.load.image(ANOKO_GLIDE, '/assets/momonga-anoko-glide.webp');
    this.load.spritesheet(ANOKO_CROUCH, '/assets/momonga-anoko-crouch.webp', { frameWidth: 208, frameHeight: 84 });
    this.load.spritesheet(MAGICAL_RUN, '/assets/momonga-magical-run.webp', { frameWidth: 256, frameHeight: 224 });
    this.load.image(MAGICAL_BASE, '/assets/momonga-magical-base.webp');
    this.load.image(MAGICAL_GLIDE, '/assets/momonga-magical-glide.webp');
    this.load.spritesheet(MAGICAL_CROUCH, '/assets/momonga-magical-crouch.webp', { frameWidth: 192, frameHeight: 74 });
    this.load.spritesheet(MAGICAL_DARK_RUN, '/assets/momonga-magical-dark-run.webp', { frameWidth: 256, frameHeight: 224 });
    this.load.image(MAGICAL_DARK_BASE, '/assets/momonga-magical-dark-base.webp');
    this.load.image(MAGICAL_DARK_GLIDE, '/assets/momonga-magical-dark-glide.webp');
    this.load.spritesheet(MAGICAL_DARK_CROUCH, '/assets/momonga-magical-dark-crouch.webp', { frameWidth: 192, frameHeight: 74 });
    this.load.spritesheet(SUPER_MAGICAL_RUN, '/assets/momonga-super-magical-run.webp', { frameWidth: 256, frameHeight: 224 });
    this.load.image(SUPER_MAGICAL_BASE, '/assets/momonga-super-magical-base.webp');
    this.load.image(SUPER_MAGICAL_GLIDE, '/assets/momonga-super-magical-glide.webp');
    this.load.spritesheet(SUPER_MAGICAL_CROUCH, '/assets/momonga-super-magical-crouch.webp', { frameWidth: 192, frameHeight: 74 });
    this.load.spritesheet(SMALL_MONSTER_RUN, '/assets/momonga-small-monster-run.webp', { frameWidth: 256, frameHeight: 224 });
    this.load.image(SMALL_MONSTER_BASE, '/assets/momonga-small-monster-base.webp');
    this.load.image(SMALL_MONSTER_GLIDE, '/assets/momonga-small-monster-glide.webp');
    this.load.spritesheet(SMALL_MONSTER_CROUCH, '/assets/momonga-small-monster-crouch.webp', { frameWidth: 192, frameHeight: 72 });
    this.load.spritesheet(SIREN_RUN, '/assets/momonga-siren-run.webp', { frameWidth: 256, frameHeight: 224 });
    this.load.image(SIREN_BASE, '/assets/momonga-siren-base.webp');
    this.load.image(SIREN_GLIDE, '/assets/momonga-siren-glide.webp');
    this.load.spritesheet(SIREN_CROUCH, '/assets/momonga-siren-crouch.webp', { frameWidth: 192, frameHeight: 72 });
    this.load.spritesheet(KUROMI_RUN, '/assets/momonga-kuromi-run.webp', { frameWidth: 256, frameHeight: 224 });
    this.load.image(KUROMI_BASE, '/assets/momonga-kuromi-base.webp');
    this.load.image(KUROMI_GLIDE, '/assets/momonga-kuromi-glide.webp');
    this.load.spritesheet(KUROMI_CROUCH, '/assets/momonga-kuromi-crouch.webp', { frameWidth: 192, frameHeight: 72 });
    this.load.spritesheet(BAT_RUN, '/assets/momonga-bat-run.webp', { frameWidth: 256, frameHeight: 224 });
    this.load.image(BAT_BASE, '/assets/momonga-bat-base.webp');
    this.load.image(BAT_GLIDE, '/assets/momonga-bat-glide.webp');
    this.load.spritesheet(BAT_CROUCH, '/assets/momonga-bat-crouch.webp', { frameWidth: 192, frameHeight: 72 });
  }
  create() {
    if (this.loadFailed) { preparing = false; model.pause(); loading.textContent = '이미지를 불러오지 못했어요. 새로고침해 주세요.'; this.scene.pause(); return; }
    this.world = this.add.container(0, 0);
    const scenery = this.add.container(0, 0);
    this.playfield = this.add.container(0, 0);
    this.world.add([scenery, this.playfield]);
    this.g = this.add.graphics(); this.hero = this.add.image(560, RULES.floor, ATLAS, 'momonga').setOrigin(.5, 1).setDepth(5);
    this.chaser = this.add.image(0, RULES.floor, ATLAS, 'dekatsuyo').setOrigin(.5, 1).setDepth(4);
    this.playfield.add([this.g, this.chaser, this.hero]);
    this.bg.build(scenery);
    this.cameos = new CameoLayer(this, scenery);
    this.scale.refresh(); loading.remove();
    sceneReady = true;
    armStart();
  }
  update(_time: number, delta: number) {
    if (model.phase === 'running') {
      accumulator += Math.min(delta / 1000, .05);
      while (accumulator >= 1 / 120) {
        model.crouch = crouchHeld;
        model.step(1 / 120);
        accumulator -= 1 / 120;
        if (isTutorialMode && model instanceof TutorialRunnerModel) {
          const trigger = model.checkStepTrigger();
          if (trigger) {
            showTutorialStep(trigger);
            break;
          }
        }
      }
    }
    if (model.activeEncounter && !mini) {
      encounterId = model.activeEncounter.id;
      mini = new SlottedMiniGame(model.activeEncounter.seed, ROSTER, lastMiniGameIndex);
      lastMiniGameIndex = mini.index;
      miniViewKey = ''; accumulator = 0; release(); releaseJump();
    }
    if (mini) {
      mini.step(Math.min(delta / 1000, .05));
      if (mini.phase === 'done' && mini.reward && encounterId !== null) {
        model.completeEncounter(encounterId, { ...mini.reward, coins: mini.coinReward }); mini = null; encounterId = null; accumulator = 0;
      }
      updateMini();
    }
    if (model.phase === 'running') displayGap = smoothGap(displayGap, model.gap, Math.min(delta / 1000, .05));
    const targetLift = Math.max(0, 120 - (model.y - RULES.playerHeight));
    if (model.elapsed < .05) this.cameraLift = 0;
    if (model.phase === 'running') this.cameraLift = smoothGap(this.cameraLift, targetLift, Math.min(delta / 1000, .05));
    this.world.y = this.cameraLift;
    model.events.length = 0; updateHud(); this.draw();
  }
  private sprite(key: string | number, x: number, y: number, w: number, h: number, atlas = ATLAS) {
    let s = this.pool[this.cursor++];
    if (!s) { s = this.add.image(0, 0, atlas, key).setDepth(2); this.pool.push(s); this.playfield.addAt(s, this.playfield.length - 2); }
    return s.setTexture(atlas, key).setCrop().setPosition(x, y).setDisplaySize(w, h).setOrigin(.5).setRotation(0).setAlpha(1).clearTint().setVisible(true);
  }
  private obstaclePart(key: string, left: number, top: number, width: number, height: number, visibleWidth = width, visibleHeight = height) {
    const frame = this.textures.get(OBSTACLE_ATLAS).get(key);
    return this.sprite(key, left, top, width, height, OBSTACLE_ATLAS).setOrigin(0, 0)
      .setCrop(0, 0, frame.width * visibleWidth / width, frame.height * visibleHeight / height);
  }
  /** Left cap + N repeated middle tiles + right cap. The surface sits 8px below the picture top, level with the floor. */
  private terrain(kind: 'pit' | 'puddle', centerX: number, modules: number, floor: number) {
    const { tile, cap, surfaceOffset } = TERRAIN, height = TERRAIN[kind].height, left = centerX - (modules * tile + 2 * cap) / 2, top = floor - surfaceOffset;
    const part = (key: string, x: number, w: number) => this.sprite(`${kind}-${key}`, x, top, w, height, TERRAIN_ATLAS).setOrigin(0, 0);
    // Middle tiles go first so the side caps (earth cliffs) cover the edges of the hole.
    for (let i = 0; i < modules; i++) part('middle', left + cap + i * tile, tile);
    part('left', left, cap);
    part('right', left + cap + modules * tile, cap);
  }
  private curtain(x: number, top: number, bottom: number, width: number) {
    const prefix = 'beam', bodyTop = top + 56, bodyBottom = bottom - 48;
    this.obstaclePart(`${prefix}-top`, x - width / 2, top, width, 56);
    // Repeat complete middle modules. Evenly distributing the final partial
    // height keeps both connection rows intact instead of cutting across leaves.
    const count = Math.max(1, Math.ceil((bodyBottom - bodyTop) / 160));
    const height = (bodyBottom - bodyTop) / count;
    for (let i = 0; i < count; i++)
      this.obstaclePart(`${prefix}-middle`, x - width / 2, bodyTop + i * height, width, height);
    this.obstaclePart(`${prefix}-bottom`, x - width / 2, bodyBottom, width, 48);
  }
  private drawFallbackBackdrop(g: Phaser.GameObjects.Graphics, floor: number, progress: number) {
    g.fillStyle(0xeff6e9).fillRect(0, -240, 1120, 1100);
    g.fillStyle(0xffe4ad).fillCircle(913, 127, 49); g.fillStyle(0xffffff, .4).fillCircle(913, 127, 65);
    for (let i = -1; i < 6; i++) { const hx = i * 310 - progress * .14 % 310; g.fillStyle(0xd7e7c4).fillEllipse(hx + 140, 406, 440, 260); }
    for (let i = -1; i < 11; i++) {
      const tx = i * 145 - progress * .38 % 145;
      g.fillStyle(0xc5cfab, .7).fillRoundedRect(tx + 17, 333, 16, 130, 8);
      g.fillStyle(0xc0d9b1, .85).fillCircle(tx + 25, 322, 38);
    }
  }
  private drawGround(g: Phaser.GameObjects.Graphics, floor: number, progress: number) {
    g.fillStyle(0xa9c78c).fillRect(0, floor, 1120, 9); g.fillStyle(0x8caa76).fillRect(0, floor + 9, 1120, 39); g.fillStyle(0x68876a).fillRect(0, floor + 48, 1120, 400);
    for (let i = -1; i < 25; i++) g.fillStyle(0xb0c597).fillRoundedRect(i * 53 - progress % 53, floor + 25, 20, 3, 2);
  }
  private draw() {
    const g = this.g, floor = RULES.floor, center = 560, progress = model.distance * RULES.scale;
    this.cursor = 0; for (const s of this.pool) s.setVisible(false);
    g.clear(); this.bg.update(progress);
    if (this.bg.ready) this.cameos.update(model.distance, RULES.scale, center, floor, model.elapsed, 1120); // scenery only, no collision
    if (!this.bg.ready) this.drawFallbackBackdrop(g, floor, progress);
    if (!this.bg.ready) this.drawGround(g, floor, progress);
    // A single repeating moss-covered branch, painted at world coordinates.
    // Its shape and grain never depend on the slot currently occupying the screen.
    for (const p of model.platforms) {
      const left = center + (p.start - model.distance) * RULES.scale, width = (p.end - p.start) * RULES.scale;
      if (left > 1140 || left + width < -20) continue;
      const middleWidth = width - 128, count = Math.max(1, Math.ceil(middleWidth / 128)), tileWidth = middleWidth / count;
      for (let i = 0; i < count; i++) {
        const x = left + 64 + i * tileWidth;
        if (x > -128 && x < 1140) this.obstaclePart('platform-middle', x, p.y - 3, tileWidth, 32);
      }
      this.obstaclePart('platform-left', left, p.y - 3, 64, 32);
      this.obstaclePart('platform-right', left + width - 64, p.y - 3, 64, 32);
    }
    for (const item of model.items) {
      if (item.used && item.kind !== 'pit' && item.kind !== 'puddle') continue;
      const ix = center + (item.x - model.distance) * RULES.scale;
      const reach = item.kind === 'pit' || item.kind === 'puddle' ? item.w / 2 + TERRAIN.cap : item.w / 2;
      if (ix + reach < -20 || ix - reach > 1140) continue;
      if (item.kind === 'coin') {
        const frame = Math.floor(model.elapsed * 10) % 12;
        this.sprite(frame, ix, item.y + item.h / 2, 38, 38, item.coinValue === 3 ? 'coin-gold-spin' : 'coin-spin');
      } else if (item.kind === 'food' || item.kind === 'gold') {
        const iy = item.y + item.h / 2, golden = item.kind === 'gold';
        const key = FOOD_ART[(item.variant ?? item.id) % FOOD_ART.length];
        const s = this.sprite(key, ix, iy, FOOD_DISPLAY_SIZE, FOOD_DISPLAY_SIZE, FOOD_ATLAS);
        if (golden) {
          s.setTint(0xffd252); g.fillStyle(0xffd468, .24).fillCircle(ix, iy, 29 + Math.sin(model.elapsed * 6) * 3);
          g.lineStyle(2, 0xfff3b8, .9);
          for (let k = 0; k < 4; k++) {
            const a = model.elapsed * 1.4 + k * Math.PI / 2, sx = ix + Math.cos(a) * 29, sy = iy + Math.sin(a) * 26, r = 3 + Math.sin(model.elapsed * 8 + k) * 1.5;
            g.lineBetween(sx - r, sy, sx + r, sy).lineBetween(sx, sy - r, sx, sy + r);
          }
        }
      } else if (item.kind === 'pit' || item.kind === 'puddle') {
        // Assembled from the terrain-water modules; the item's width is the real opening (caps include their own bank).
        this.terrain(item.kind, ix, item.modules ?? 1, floor);
      } else {
        const overhead = item.kind === 'beam' || item.kind === 'crawl';
        const obstacleFloor = item.y + item.h + (overhead ? 44 : 0);
        g.fillStyle(0x294b31, .1).fillEllipse(ix, obstacleFloor + 3, item.w + 15, 10);
        if (item.kind === 'beam') this.curtain(ix, -300, item.y + item.h, item.w);
        else if (item.kind === 'crawl') this.obstaclePart('crawl', ix - item.w / 2, item.y, item.w, item.h);
        else if (item.kind === 'block' && item.variant === 1) {
          // Rock variant: same hitbox as the stump, drawn at its own aspect (160x91) and sitting on the ground.
          const rw = 100, rh = rw * 91 / 160;
          this.sprite('obstacle-rock', ix, item.y + item.h - rh / 2, rw, rh, ATLAS);
        } else this.sprite(item.kind === 'block' ? 'block' : item.kind === 'tower' ? 'tower' : 'obstacle-log',
          ix, item.y + item.h / 2, item.w, item.h, item.kind === 'long' ? ATLAS : OBSTACLE_ATLAS);
      }
    }
    for (const npc of model.encounters) {
      if (npc.used) continue;
      const x = center + (npc.x - model.distance) * RULES.scale;
      if (x < -80 || x > 1200) continue;
      g.fillStyle(0x355340, .15).fillEllipse(x, npc.y + 6, 62, 10);
      this.sprite('mob', x, npc.y - 51.5, 88, 103, EVENT_ATLAS);
      g.fillStyle(0xfff5cb).fillCircle(x + 28, npc.y - 110, 13);
      g.lineStyle(2, 0x94745c).strokeCircle(x + 28, npc.y - 110, 13);
      g.lineStyle(3, 0x94745c).lineBetween(x + 28, npc.y - 118, x + 28, npc.y - 109);
      g.fillStyle(0x94745c).fillCircle(x + 28, npc.y - 103, 1.8);
    }
    const cx = monsterX(displayGap), moving = model.phase === 'running';
    const runFrame = Math.floor(model.elapsed * 12) % 4;
    const monsterFrame = `dekatsuyo-run-${Math.floor(model.elapsed * 14) % 4}`;
    this.chaser.setTexture(ATLAS, monsterFrame).setVisible(cx + MONSTER_WIDTH/2 > 0).setPosition(cx, floor + (moving ? Math.sin(model.elapsed * 14) * 3 : 0)).setDisplaySize(MONSTER_WIDTH, MONSTER_HEIGHT).setRotation(moving ? Math.sin(model.elapsed * 7) * .012 : 0);
    const hx = center - 34 * Math.sin(Math.PI * Math.min(1, model.hitFlash / RULES.hitInvulnerability));
    const gliding = (model as { gliding?: boolean }).gliding === true;
    const duck = model.crouch && model.grounded, bob = gliding ? Math.sin(model.elapsed * 7) * 1.5
      : moving && model.grounded && !duck ? Math.abs(Math.sin(model.elapsed * 13)) * 3 : 0;
    const shadowFloor = model.platforms.find(p => model.distance >= p.start && model.distance <= p.end && model.y <= p.y + .1)?.y ?? floor;
    const height = Math.max(0, shadowFloor-model.y);
    g.fillStyle(0x355340, .16/(1+height/200)).fillEllipse(hx, shadowFloor + 7, Math.max(42, 88-height*.12), 12);
    g.fillStyle(0x355340, .18).fillEllipse(cx, floor+7, MONSTER_WIDTH*.55, 14);
    const crawlFrame = Math.floor(model.elapsed * 10) % 4;
    const heroFrame = gliding ? 'momonga-glide' : duck ? moving ? `momonga-crouch-${crawlFrame}` : 'momonga-crouch'
      : moving && model.grounded ? `momonga-run-${runFrame}` : 'momonga';
    // Preserve the glide artwork's aspect ratio while matching the running head/body scale.
    const equippedSkin = authService.getUser()?.equippedSkin;
    const activeSkin = currentTestSkin !== 'none'
      ? currentTestSkin
      : (equippedSkin === 'momonga-bat' ? 'bat' : equippedSkin === 'momonga-kuromi' ? 'kuromi' : equippedSkin === 'momonga-super-magical' ? 'super-magical' : equippedSkin === 'momonga-magical-dark' ? 'magical-dark' : equippedSkin === 'momonga-magical' ? 'magical' : equippedSkin === 'momonga-kigurumi-siren' ? 'siren' : equippedSkin === 'momonga-kigurumi-small-monster' ? 'small-monster' : equippedSkin === 'momonga-kigurumi-anoko' ? 'anoko' : equippedSkin === 'momonga-kigurumi-dekatsuyo' ? 'dekatsuyo' : equippedSkin === 'momonga-kigurumi-usagi' ? 'usagi' : equippedSkin === 'momonga-kigurumi-hachiware' ? 'hachiware' : equippedSkin === 'momonga-kigurumi-chiikawa' ? 'chiikawa' : equippedSkin === 'momonga-hula' ? 'hula' : 'none');

    const hulaActive = activeSkin === 'hula' && !hulaArtFailed && HULA_TEXTURES.every(key => this.textures.exists(key));
    const chiikawaActive = activeSkin === 'chiikawa' && !chiikawaArtFailed && CHIIKAWA_TEXTURES.every(key => this.textures.exists(key));
    const hachiwareActive = activeSkin === 'hachiware' && !hachiwareArtFailed && HACHIWARE_TEXTURES.every(key => this.textures.exists(key));
    const usagiActive = activeSkin === 'usagi' && !usagiArtFailed && USAGI_TEXTURES.every(key => this.textures.exists(key));
    const smallMonsterActive = activeSkin === 'small-monster' && !smallMonsterArtFailed && SMALL_MONSTER_TEXTURES.every(key => this.textures.exists(key));
    const sirenActive = activeSkin === 'siren' && !sirenArtFailed && SIREN_TEXTURES.every(key => this.textures.exists(key));
    const kuromiActive = activeSkin === 'kuromi' && !kuromiArtFailed && KUROMI_TEXTURES.every(key => this.textures.exists(key));
    const batActive = activeSkin === 'bat' && !batArtFailed && BAT_TEXTURES.every(key => this.textures.exists(key));
    const dekatsuyoActive = activeSkin === 'dekatsuyo' && !dekatsuyoArtFailed && DEKATSUYO_TEXTURES.every(key => this.textures.exists(key));
    const anokoActive = activeSkin === 'anoko' && !anokoArtFailed && ANOKO_TEXTURES.every(key => this.textures.exists(key));
    const magicalActive = activeSkin === 'magical' && !magicalArtFailed && MAGICAL_TEXTURES.every(key => this.textures.exists(key));
    const magicalDarkActive = activeSkin === 'magical-dark' && !magicalDarkArtFailed && MAGICAL_DARK_TEXTURES.every(key => this.textures.exists(key));
    const superMagicalActive = activeSkin === 'super-magical' && !superMagicalArtFailed && SUPER_MAGICAL_TEXTURES.every(key => this.textures.exists(key));

    let charTexture = ATLAS;
    let charFrame: string | number = heroFrame;

    let heroWidth = duck ? 120 : 110;
    let heroHeight = gliding ? 81 : duck ? 43 : 98;
    let heroYOffset = 4;

    if (superMagicalActive) {
      charTexture = gliding ? SUPER_MAGICAL_GLIDE : duck ? SUPER_MAGICAL_CROUCH : model.grounded ? SUPER_MAGICAL_RUN : SUPER_MAGICAL_BASE;
      charFrame = gliding || !duck && !model.grounded ? '__BASE' : duck ? moving ? crawlFrame : 0 : runFrame;
    } else if (magicalDarkActive) {
      charTexture = gliding ? MAGICAL_DARK_GLIDE : duck ? MAGICAL_DARK_CROUCH : model.grounded ? MAGICAL_DARK_RUN : MAGICAL_DARK_BASE;
      charFrame = gliding || !duck && !model.grounded ? '__BASE' : duck ? moving ? crawlFrame : 0 : runFrame;
    } else if (magicalActive) {
      charTexture = gliding ? MAGICAL_GLIDE : duck ? MAGICAL_CROUCH : model.grounded ? MAGICAL_RUN : MAGICAL_BASE;
      charFrame = gliding || !duck && !model.grounded ? '__BASE' : duck ? moving ? crawlFrame : 0 : runFrame;
    } else if (anokoActive) {
      charTexture = gliding ? ANOKO_GLIDE : duck ? ANOKO_CROUCH : model.grounded ? ANOKO_RUN : ANOKO_BASE;
      charFrame = gliding || !duck && !model.grounded ? '__BASE' : duck ? moving ? crawlFrame : 0 : runFrame;
      if (gliding) {
        heroWidth = 120;
        heroHeight = 82; // 150x102 aspect ratio proportional
        heroYOffset = 4;
      } else if (duck) {
        heroWidth = 130;
        heroHeight = 52.5; // 208x84 aspect ratio proportional to 130 width
        heroYOffset = 4 - (52.5 - 43) / 2; // Keep bottom contact aligned to ground
      }
    } else if (dekatsuyoActive) {
      charTexture = gliding ? DEKATSUYO_GLIDE : duck ? DEKATSUYO_CROUCH : model.grounded ? DEKATSUYO_RUN : DEKATSUYO_BASE;
      charFrame = gliding || !duck && !model.grounded ? '__BASE' : duck ? moving ? crawlFrame : 0 : runFrame;
    } else if (sirenActive) {
      charTexture = gliding ? SIREN_GLIDE : duck ? SIREN_CROUCH : model.grounded ? SIREN_RUN : SIREN_BASE;
      charFrame = gliding || !duck && !model.grounded ? '__BASE' : duck ? moving ? crawlFrame : 0 : runFrame;
      if (gliding) {
        heroWidth = 124;
        heroHeight = 91; // Finely tuned glide size to match jump perfectly without feeling oversized
        heroYOffset = 4;
      } else if (duck) {
        heroWidth = 145;
        heroHeight = 52.5; // Scale up proportionally to match running head and torso volume
        heroYOffset = 4 - (52.5 - 43) / 2; // Keep bottom contact aligned to ground
      }
    } else if (batActive) {
      charTexture = gliding ? BAT_GLIDE : duck ? BAT_CROUCH : model.grounded ? BAT_RUN : BAT_BASE;
      charFrame = gliding || !duck && !model.grounded ? '__BASE' : duck ? moving ? crawlFrame : 0 : runFrame;
      if (gliding) {
        heroWidth = 124;
        heroHeight = 91; // Match running and jumping head/body volume
      } else if (duck) {
        heroWidth = 135;
        heroHeight = 52.5; // Bat costume has spread wings, upscale slightly to maintain substantial volume
        heroYOffset = 4 - (52.5 - 43) / 2; // Keep bottom contact aligned to ground
      }
    } else if (smallMonsterActive) {
      charTexture = gliding ? SMALL_MONSTER_GLIDE : duck ? SMALL_MONSTER_CROUCH : model.grounded ? SMALL_MONSTER_RUN : SMALL_MONSTER_BASE;
      charFrame = gliding || !duck && !model.grounded ? '__BASE' : duck ? moving ? crawlFrame : 0 : runFrame;
    } else if (usagiActive) {
      charTexture = gliding ? USAGI_GLIDE : duck ? USAGI_CROUCH : model.grounded ? USAGI_RUN : USAGI_BASE;
      charFrame = gliding || !duck && !model.grounded ? '__BASE' : duck ? moving ? crawlFrame : 0 : runFrame;
      if (gliding) {
        heroWidth = 110;
        heroHeight = 94; // 138x118 aspect ratio proportional to 110 width
        heroYOffset = 4;
      } else if (duck) {
        heroWidth = 120;
        heroHeight = 52.5; // 192x84 aspect ratio proportional to 120 width
        heroYOffset = 4 - (52.5 - 43) / 2; // Keep bottom contact aligned to ground
      }
    } else if (hachiwareActive) {
      charTexture = gliding ? HACHIWARE_GLIDE : duck ? HACHIWARE_CROUCH : model.grounded ? HACHIWARE_RUN : HACHIWARE_BASE;
      charFrame = gliding || !duck && !model.grounded ? '__BASE' : duck ? moving ? crawlFrame : 0 : runFrame;
    } else if (chiikawaActive) {
      charTexture = gliding ? CHIIKAWA_GLIDE : duck ? CHIIKAWA_CROUCH : model.grounded ? CHIIKAWA_RUN : CHIIKAWA_BASE;
      charFrame = gliding || !duck && !model.grounded ? '__BASE' : duck ? moving ? crawlFrame : 0 : runFrame;
    } else if (kuromiActive) {
      charTexture = gliding ? KUROMI_GLIDE : duck ? KUROMI_CROUCH : model.grounded ? KUROMI_RUN : KUROMI_BASE;
      charFrame = gliding || !duck && !model.grounded ? '__BASE' : duck ? moving ? crawlFrame : 0 : runFrame;
      if (gliding) {
        heroWidth = 124;
        heroHeight = 91; // Match running and jumping head/body volume
      } else if (duck) {
        heroWidth = 135.0;
        heroHeight = 52.5;
        heroYOffset = 4 - (52.5 - 43) / 2;
      }
    } else if (hulaActive) {
      charTexture = gliding ? HULA_GLIDE : duck ? HULA_CROUCH : model.grounded ? HULA_RUN : HULA_BASE;
      charFrame = gliding || !duck && !model.grounded ? '__BASE' : duck ? moving ? crawlFrame : 0 : runFrame;
    }

    this.hero.setTexture(charTexture, charFrame).setPosition(hx, model.y + heroYOffset - bob).setDisplaySize(heroWidth, heroHeight).setRotation(gliding ? -.04 + Math.sin(model.elapsed * 5) * .025 : duck ? 0 : !model.grounded ? -.08 : moving ? Math.sin(model.elapsed * 13) * .025 : 0).setVisible(!(model.hitFlash > 0 && Math.floor(model.hitFlash * 18) % 2)).clearTint();
    if (gliding) {
      for (let j = 0; j < 3; j++) {
        const y = model.y - 56 + j * 18 - bob;
        g.lineStyle(2, 0xa8cbdc, .55).lineBetween(hx - 82 - j * 6, y, hx - 62 - j * 3, y);
      }
    }
    if (model.eventBoost > 0 && model.boost === 0) {
      for (let j = 1; j < 4; j++) g.lineStyle(3, 0x98bf90, .5 / j).lineBetween(hx - 60 - j * 18, model.y - j * 19, hx - 30 - j * 18, model.y - j * 19);
    }
    if (model.boost > 0) {
      this.hero.setTint(0xffeec1); g.lineStyle(3, 0xffe393).strokeEllipse(hx, model.y - model.height / 2, 132, model.height + 30);
      for (let j = 1; j < 4; j++) g.lineStyle(3, 0xffd979, .5 / j).lineBetween(hx - 60 - j * 18, model.y - j * 19, hx - 30 - j * 18, model.y - j * 19);
    }
  }
}
start.addEventListener('click', () => { if (model.phase === 'paused') { model.start(); accumulator = 0; updateHud(); } else begin(); });
$('home-play').addEventListener('click', begin); $('restart').addEventListener('click', begin); pause.addEventListener('click', togglePause);
const jumpButton = $('jump'), crouchButton = $('crouch');
jumpButton.addEventListener('pointerdown', e => { e.preventDefault(); jumpButton.classList.add('held'); jumpButton.setPointerCapture(e.pointerId); model.crouch = crouchHeld; model.jump(); });
function releaseJump() { jumpButton.classList.remove('held'); model.releaseJump(); }
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) jumpButton.addEventListener(event, releaseJump);
crouchButton.addEventListener('pointerdown', e => { e.preventDefault(); crouchHeld = true; model.crouch = true; crouchButton.classList.add('held'); crouchButton.setPointerCapture(e.pointerId); });
// Crouch keys: ArrowDown, Ctrl (left or right). Crouch lasts while any of them is held.
const CROUCH_KEYS = ['ArrowDown', 'ControlLeft', 'ControlRight'], crouchKeysDown = new Set<string>();
function release() { crouchKeysDown.clear(); crouchHeld = false; model.crouch = false; crouchButton.classList.remove('held'); }
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) crouchButton.addEventListener(event, release);
// ============================================================================
// 자체 커스텀 대화상자 (Alert / Confirm) 모듈
// ============================================================================
const customDialogBackdrop = $('custom-dialog-backdrop');
const customDialogTitle = $('custom-dialog-title');
const customDialogIcon = $('custom-dialog-icon');
const customDialogMsg = $('custom-dialog-msg');
const customDialogCancel = $<HTMLButtonElement>('custom-dialog-cancel');
const customDialogConfirm = $<HTMLButtonElement>('custom-dialog-confirm');

let dialogResolve: ((value: boolean) => void) | null = null;

function showCustomConfirm(msg: string, title = '확인', icon = '❓'): Promise<boolean> {
  return new Promise(resolve => {
    dialogResolve = resolve;
    if (customDialogTitle) customDialogTitle.textContent = title;
    if (customDialogIcon) customDialogIcon.textContent = icon;
    if (customDialogMsg) customDialogMsg.textContent = msg;
    if (customDialogCancel) customDialogCancel.hidden = false;
    if (customDialogConfirm) customDialogConfirm.textContent = '확인';
    if (customDialogBackdrop) customDialogBackdrop.hidden = false;
  });
}

function showCustomAlert(msg: string, title = '알림', icon = '💬'): Promise<void> {
  return new Promise(resolve => {
    dialogResolve = () => resolve();
    if (customDialogTitle) customDialogTitle.textContent = title;
    if (customDialogIcon) customDialogIcon.textContent = icon;
    if (customDialogMsg) customDialogMsg.textContent = msg;
    if (customDialogCancel) customDialogCancel.hidden = true;
    if (customDialogConfirm) customDialogConfirm.textContent = '확인';
    if (customDialogBackdrop) customDialogBackdrop.hidden = false;
  });
}

// 전역 window 객체에도 노출 (auth.ts 등에서 사용 가능)
(window as unknown as { showCustomAlert: typeof showCustomAlert; showCustomConfirm: typeof showCustomConfirm }).showCustomAlert = showCustomAlert;
(window as unknown as { showCustomAlert: typeof showCustomAlert; showCustomConfirm: typeof showCustomConfirm }).showCustomConfirm = showCustomConfirm;

customDialogConfirm?.addEventListener('click', () => {
  if (customDialogBackdrop) customDialogBackdrop.hidden = true;
  if (dialogResolve) {
    dialogResolve(true);
    dialogResolve = null;
  }
});

customDialogCancel?.addEventListener('click', () => {
  if (customDialogBackdrop) customDialogBackdrop.hidden = true;
  if (dialogResolve) {
    dialogResolve(false);
    dialogResolve = null;
  }
});

// ============================================================================
// 전체화면 및 가로모드 전환 기능
// ============================================================================
const fsToggle = $('fullscreen-toggle');
const fsEnterIcon = fsToggle?.querySelector<SVGElement>('.ico-fullscreen');
const fsExitIcon = fsToggle?.querySelector<SVGElement>('.ico-exit-fullscreen');

async function toggleFullscreenLandscape() {
  try {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      // 가로 모드 락 시도 (지원 브라우저인 경우)
      if (screen.orientation && 'lock' in screen.orientation) {
        try {
          await (screen.orientation as unknown as { lock: (orientation: string) => Promise<void> }).lock('landscape');
        } catch {
          /* 일부 미지원 기기 또는 권한 정책 에러 조용히 무시 */
        }
      }
    } else {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
      if (screen.orientation && 'unlock' in screen.orientation) {
        try {
          (screen.orientation as unknown as { unlock: () => void }).unlock();
        } catch {
          /* optional */
        }
      }
    }
  } catch (err) {
    console.warn('전체화면 전환 실패:', err);
  }
}

function updateFullscreenIcons() {
  const isFs = !!document.fullscreenElement;
  if (fsEnterIcon) fsEnterIcon.style.display = isFs ? 'none' : 'block';
  if (fsExitIcon) fsExitIcon.style.display = isFs ? 'block' : 'none';
}

fsToggle?.addEventListener('click', toggleFullscreenLandscape);
document.addEventListener('fullscreenchange', updateFullscreenIcons);

function returnHome() {
  preparing = false; ready.cancel();
  release(); releaseJump(); model.pause(); mini = null; encounterId = null; updateMini(); updateHud();
  play.hidden = true; home.hidden = false; game?.loop.sleep(); dropFocus(); window.scrollTo({ top: 0 });
}
$('home-return').addEventListener('click', returnHome);
$('pause-home').addEventListener('click', returnHome);
$('countdown-home').addEventListener('click', returnHome);
window.addEventListener('keydown', e => {
  // Horizontal navigation is suppressed while playing; Tab is handled globally.
  const live = intro.active || ready.active || preparing
    || !play.hidden && model.phase === 'running' && !mini
    || !!mini && !mini.paused && mini.inPlay;
  const usagiPlaying = !!mini && mini.inner instanceof UsagiGame && mini.inner.interactive && !mini.paused;
  const kaniPlaying = !!mini && mini.inner instanceof KaniGame && mini.inner.interactive && !mini.paused;
  const shisaPlaying = !!mini && mini.inner instanceof ShisaGame && mini.inner.interactive && !mini.paused;
  if (!usagiPlaying && !kaniPlaying && !shisaPlaying && live && !e.ctrlKey && !e.metaKey && !e.altKey && ['ArrowLeft', 'ArrowRight'].includes(e.code)) {
    e.preventDefault(); return;
  }
  if (devActive && !mini) { if (e.code === 'Escape') devClose(); return; } // test menu: keys must not start a run
  if (e.target instanceof HTMLElement && (e.target.closest('#auth-modal') || e.target.closest('#shop-modal'))) return;
  if (home.hidden === false && e.target instanceof HTMLInputElement) return;
  if (e.target instanceof HTMLElement && e.target.closest('[role="switch"]') && ['Space', 'Enter'].includes(e.code)) return;
  if (e.target instanceof HTMLButtonElement && e.target.classList.contains('stop-running') && ['Space', 'Enter'].includes(e.code)) return;
  if (intro.active) {
    if (e.code === 'Escape') { e.preventDefault(); intro.skip(); }
    if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code) && e.target instanceof HTMLVideoElement) e.preventDefault();
    return;
  }
  if (ready.active || preparing) {
    if (e.code === 'Escape' || e.code === 'KeyP') { e.preventDefault(); ready.pause(); }
    if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code) && !(e.target instanceof HTMLButtonElement)) e.preventDefault();
    return;
  }
  if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault(); if (e.repeat) return;
  if (mini) {
      if (mini.inner instanceof UsagiGame && mini.inner.interactive && !mini.paused) {
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); mini.pressLane?.('left'); updateMini(); return; }
        if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); mini.pressLane?.('right'); updateMini(); return; }
      }
      if (kaniPlaying) {
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); mini.moveCursor?.(-1); updateMini(); return; }
        if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); mini.moveCursor?.(1); updateMini(); return; }
      }
      if (shisaPlaying) {
        if (e.code === 'ArrowLeft') { e.preventDefault(); mini.moveCursor?.(-1); updateMini(); return; }
        if (e.code === 'ArrowRight') { e.preventDefault(); mini.moveCursor?.(1); updateMini(); return; }
      }
      if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); miniAction(); }
      if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
      return;
    }
  if (tutorialStepActive) {
    const requiredAction = tutorialStepActive.expectedAction;

    // 조작이 필요 없는 일반 안내 스텝(expectedAction === 'none')인 경우:
    // Space 또는 Enter를 누르면 말풍선만 닫고 게임을 재개 (점프는 발생하지 않음)
    if (requiredAction === 'none') {
      if (['Space', 'Enter'].includes(e.code)) {
        e.preventDefault();
        closeTutorialStep();
        return;
      }
      return;
    }

    // 조작이 필요한 스텝(jump, double_jump, glide, drop, crouch):
    // 1) 점프 계열 액션 요구 시: Space 또는 ArrowUp 입력 시에만 통과하고 즉시 점프 실행
    if (['jump', 'double_jump', 'glide', 'drop'].includes(requiredAction)) {
      if (['Space', 'ArrowUp'].includes(e.code)) {
        e.preventDefault();
        closeTutorialStep();
        jumpButton.classList.add('held');
        model.crouch = crouchHeld;
        model.jump();
        return;
      }
      // 다른 키는 무시하고 해당 조작키 입력을 기다림
      return;
    }

    // 2) 앉기/기어가기 액션 요구 시: crouch 키 입력 시에만 통과하고 즉시 앉기 실행
    if (requiredAction === 'crouch') {
      if (CROUCH_KEYS.includes(e.code)) {
        e.preventDefault();
        closeTutorialStep();
        crouchKeysDown.add(e.code);
        crouchHeld = true;
        model.crouch = true;
        crouchButton.classList.add('held');
        return;
      }
      return;
    }
    return;
  }
  if (e.code === 'Space' || e.code === 'ArrowUp') {
    if (home.hidden === false) {
      // 메인(홈) 화면에서는 스페이스바로 게임을 바로 시작하지 않고 '달리기 시작' 버튼 클릭으로만 시작
      return;
    }
    jumpButton.classList.add('held');
    if (model.phase === 'ready' || model.phase === 'over') begin();
    else if (model.phase === 'paused') togglePause();
    else { model.crouch = crouchHeld; model.jump(); }
  }
  if (CROUCH_KEYS.includes(e.code) && !play.hidden) { crouchKeysDown.add(e.code); crouchHeld = true; model.crouch = true; crouchButton.classList.add('held'); }
  if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
});
window.addEventListener('keyup', e => { if (mini && (e.code === 'Space' || e.code === 'Enter')) { mini.release(); updateMini(); } if (CROUCH_KEYS.includes(e.code)) { crouchKeysDown.delete(e.code); if (crouchKeysDown.size === 0) release(); } if (e.code === 'Space' || e.code === 'ArrowUp') releaseJump(); });
function backgroundPause() { ready.pause(); release(); releaseJump(); model.pause(); mini?.release(); mini?.pause(); updateMini(); if (!play.hidden) updateHud(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) backgroundPause(); });
window.addEventListener('blur', backgroundPause); window.addEventListener('orientationchange', backgroundPause);
document.querySelectorAll<HTMLElement>('.control small,.modal-help').forEach(el => { el.hidden = true; });
$('status').hidden = true;

const miniScreen = $('mini-screen'), miniActionButton = $<HTMLButtonElement>('mini-action');
const characterNames: Record<Character, string> = { chiikawa: '치이카와', hachiware: '하치와레', usagi: '우사기' };
const eventKeys = [...CHARACTERS, 'mob', 'lemon'];
function portrait(el: HTMLElement, key: string, width: number) {
  const scale = width / 192, x = eventKeys.indexOf(key) * 196 + 2;
  Object.assign(el.style, { width: `${width}px`, height: `${224 * scale}px`, backgroundSize: `${1024 * scale}px ${256 * scale}px`, backgroundPosition: `${-x * scale}px ${-2 * scale}px` });
}
// The reel repeats the roster; it lands on cell REEL_BASE + winner, so enough cells follow the base.
const REEL_BASE = ROSTER.length * Math.ceil(12 / ROSTER.length);
function portraitEntry(el: HTMLElement, entry: RosterEntry, width: number) {
  if ('atlas' in entry.portrait) { el.style.backgroundImage = ''; portrait(el, entry.portrait.atlas, width); return; }
  const h = width * 224 / 192;
  Object.assign(el.style, { width: `${width}px`, height: `${h}px`, backgroundImage: `url('${entry.portrait.url}')`, backgroundSize: `${width}px ${h}px`, backgroundPosition: '0 0' });
}
for (let i = 0; i < REEL_BASE + ROSTER.length; i++) {
  const cell = document.createElement('div'), image = document.createElement('span');
  cell.className = 'slot-cell'; image.className = 'event-sprite'; portraitEntry(image, ROSTER[i % ROSTER.length], 104);
  cell.append(image); $('slot-reel').append(cell);
}
const lemons = Array.from({ length: 5 }, (_, n) => {
  const cell = document.createElement('div'), image = document.createElement('span'), mark = document.createElement('span');
  cell.className = 'lemon-cell'; image.className = 'event-sprite'; portrait(image, 'lemon', 88);
  mark.className = 'lemon-mark'; mark.hidden = true; cell.setAttribute('aria-label', `레몬 ${n + 1}`); cell.append(image, mark); $('lemon-tray').append(cell);
  return { cell, image, mark };
});
function layoutMiniArt() {
  const compact = window.innerHeight <= 520 && window.innerWidth > window.innerHeight;
  const inside = Math.min(740, window.innerWidth - 24) - (window.innerWidth <= 500 ? 30 : 58);
  const small = Math.min(compact ? 30 : 40, (inside - 32) / 5);
  for (const {image} of lemons) portrait(image, 'lemon', Math.max(24, small));
  // The centre lemon is exactly the success band: its width is the band's share of the stage.
  const stage = $('stage-lemon'), box = $('stage-lemon').parentElement as HTMLElement, w = box.clientWidth || Math.min(480, inside);
  const lw = w * (MINI_RULES.targetMax - MINI_RULES.targetMin); portrait(stage, 'lemon', lw);
  // The full lemon (including its leaf) fits in atlas rows84..223; trim only empty space.
  stage.style.height = `${140 * lw / 192}px`; stage.style.backgroundPositionY = `${-84 * lw / 192}px`;
}
layoutMiniArt(); window.addEventListener('resize', layoutMiniArt);
// Developer mini game test mode: double-click the golden food icon on the home screen.
// It plays any roster game on its own (no run, no rewards) and always has an exit back to home.
let devActive = false, devFrame = 0, devLast = 0;
function devOpen() {
  if (devActive || home.hidden || intro.active || ready.active || preparing) return;
  devActive = true; home.inert = true; devShowMenu(); $('dev-exit').hidden = false;
}
function devShowMenu() {
  mini = null; miniViewKey = ''; updateMini();
  $('dev-mini').hidden = false; $('dev-exit').hidden = false;
  const list = $('dev-list'); list.textContent = '';
  for (const entry of DEV_ROSTER) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'primary'; b.textContent = entry.name;
    b.addEventListener('click', () => devPlay(entry)); list.append(b);
  }
}
function devPlay(entry: RosterEntry) {
  $('dev-mini').hidden = true;
  const g = new SlottedMiniGame(Date.now(), [entry]); g.step(MINI_RULES.selectionSeconds); // no slot reel: straight to the game
  mini = g; miniViewKey = ''; updateMini(); devLast = 0; cancelAnimationFrame(devFrame); devFrame = requestAnimationFrame(devTick);
}
function devTick(now: number) {
  if (!devActive || !mini) return;
  const dt = devLast ? Math.min((now - devLast) / 1000, .05) : 0; devLast = now;
  mini.step(dt);
  // Finished (the real run would count down to resume): return to the test menu instead.
  if (mini.phase === 'countdown' || mini.phase === 'done') { devShowMenu(); return; }
  updateMini(); devFrame = requestAnimationFrame(devTick);
}
function devClose() {
  if (!devActive) return;
  devActive = false; cancelAnimationFrame(devFrame); mini?.release(); mini = null; encounterId = null; miniViewKey = '';
  updateMini(); $('dev-mini').hidden = true; $('dev-exit').hidden = true; home.inert = false;
}
$('dev-exit').addEventListener('click', devClose);
for (const el of document.querySelectorAll<HTMLElement>('.how-icon.yellow, .gold-food')) el.addEventListener('dblclick', devOpen);
function miniAction() {
  if (!mini) return;
  if (mini.paused) mini.resume();
  else if (mini.phase === 'intro') mini.start();
  else if (mini.phase === 'result') { release(); releaseJump(); mini.continue(); }
  else mini.press();
  updateMini();
}
// Hold games need the pointer's down and up. In an interactive phase the button acts on pointerdown and
// releases on pointerup/cancel/capture loss; the click that follows is ignored. Every other phase keeps click.
let pointerPressed = false, swallowClick = false, swallowTimer = 0;
miniActionButton.addEventListener('pointerdown', e => {
  swallowClick = false;
  if (!mini || mini.paused || !mini.interactive || e.button > 0) return;
  e.preventDefault(); miniActionButton.setPointerCapture(e.pointerId);
  pointerPressed = true; swallowClick = true; mini.press(); updateMini();
});
const pointerRelease = () => {
  if (!pointerPressed) return;
  pointerPressed = false; mini?.release(); updateMini();
  clearTimeout(swallowTimer); swallowTimer = window.setTimeout(() => { swallowClick = false; }, 400); // the click of this press, if any, arrives first
};
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) miniActionButton.addEventListener(type, pointerRelease);
miniActionButton.addEventListener('click', () => { if (swallowClick) { swallowClick = false; return; } miniAction(); });
$('countdown-resume').addEventListener('click', togglePause);
// The kurimanju portrait is the separate image /assets/event-kurimanju.webp (192x224), shown next to the glass.
const KURI_ART = true, kuriState = { key: '' }, rakkoState = { key: '' }, usagiState = { key: '' }, weedState = { key: '' }, kaniState = { key: '' }, shisaState = { key: '' }; let usagiMounted = false, weedMounted = false, kaniMounted = false, shisaMounted = false;
// Common start / result frame for every mini game (runs after each game's own render and overrides it on the
// intro and result screens): character image + game name + 1-2 line guide + start button, and on the result only
// the character image and the plain reward (no scores, no reaction text), then the back button.
const MINI_INFO: Record<string, { name: string; intro: string }> = {
  chiikawa: { name: '치이카와의 레몬 스티커 붙이기', intro: '파란 스티커가 레몬 안에 들어오면 Space나 버튼을 눌러 붙여요.' },
  kurimanju: { name: '쿠리만쥬에게 맥주 따라주기', intro: 'Space나 버튼을 누르고 있다가 맥주선에서 놓아요. 한 번 더 눌러 거품선까지 채워요.' },
  rakko: { name: '랏코 스승의 맹수 토벌 훈련', intro: '두 동그라미가 딱 겹칠 때 버튼이나 Space로 공격해요.' },
  hachiware: { name: '하치와레의 풀뽑기 노동', intro: '가운데 칸에 풀이 오면 뽑기 버튼이나 Space! 꽃이 오면 가만히 지나가요.' },
  usagi: { name: '우사기의 신나는 댄스 타임', intro: '양쪽에서 오는 음표가 가운데에 닿을 때 ←/→ 또는 아래 버튼을 눌러요.' },
  kani: { name: '카니의 헌책방 정리', intro: '제목을 보고 ←/→로 책장을 고른 뒤 Space, 또는 아래 버튼을 눌러 꽂아요.' },
  shisa: { name: '시사의 라멘 낭랑 알바', intro: '주문서의 재료와 개수를 보고 담아요. 좌우+Space 또는 재료 터치, 순서는 자유예요.' },
};
const setText = (id: string, text: string) => { const el = $(id); if (el.textContent !== text) el.textContent = text; };
function applyCommonFrame() {
  if (!mini || mini.phase === 'selecting' || mini.phase === 'countdown') return;
  const inner = mini.inner, phase = inner.phase, info = MINI_INFO[mini.entry.id];
  if (!info || (phase !== 'intro' && phase !== 'result')) return;
  const image = $('mini-portrait'), frameKey = `${mini.entry.id}:${phase}`;
  image.hidden = false;
  if (image.dataset.frame !== frameKey) { image.dataset.frame = frameKey; portraitEntry(image, mini.entry, 88); }
  $('kuri-portrait').hidden = true; // the common frame already shows the character
  // Start / result show only the common frame: every game panel and the sticker game's stage stay hidden (updateMiniCore restores them for play).
  for (const id of ['kuri-panel', 'rakko-panel', 'usagi-panel', 'weed-panel', 'kani-panel', 'shisa-panel', 'lemon-tray', 'sticker-timing']) $(id).hidden = true;
  setText('mini-character', '');
  if (phase === 'intro') { setText('mini-title', info.name); setText('mini-copy', info.intro); setText('mini-reward', ''); return; }
  setText('mini-title', ''); setText('mini-copy', '');
  setText('mini-reward', inner.reward ? describeReward({ ...inner.reward, coins: mini.coinReward }) : '');
}
function updateMini() { updateMiniCore(); applyCommonFrame(); }
function updateMiniCore() {
  // Called by begin/background handlers only after the module's DOM setup has finished.
  if (!mini) {
    $('mini-screen').hidden = true; $('mini-countdown').hidden = true; document.querySelector<HTMLElement>('.hud-buttons')!.hidden = false;
    play.inert = false; document.body.style.overflow = '';
    $<HTMLButtonElement>('jump').disabled = false; $<HTMLButtonElement>('crouch').disabled = false; return;
  }
  const g = mini, countdown = g.phase === 'countdown';
  $('countdown-home').hidden = !g.paused;
  document.querySelector<HTMLElement>('.hud-buttons')!.hidden = true;
  miniScreen.hidden = countdown; $('mini-countdown').hidden = !countdown;
  play.inert = !countdown; document.body.style.overflow = countdown ? '' : 'hidden';
  $<HTMLButtonElement>('jump').disabled = true; $<HTMLButtonElement>('crouch').disabled = true;
  if (countdown) {
    const isPaused = !!g.paused;
    const label = $('countdown-label');
    if (label) label.textContent = isPaused ? '잠깐 쉬어 가요' : '다시 달릴 준비!';
    const numEl = $('countdown-number');
    if (numEl) {
      numEl.textContent = isPaused ? '⏸' : String(Math.max(1, Math.ceil(g.countdownRemaining)));
      numEl.classList.toggle('is-paused', isPaused);
    }
    $('countdown-resume').hidden = !isPaused;
    $('countdown-home').hidden = !isPaused;
    return;
  }
  if (g.phase === 'selecting') {
    // Slot reel: only the roster's characters spin by, and it lands on the winner.
    const t = Math.min(1, g.elapsed / MINI_RULES.selectionSeconds), steps = REEL_BASE + g.index;
    $('slot-reel').style.transform = `translateY(${-132 * steps * (1 - (1 - t) ** 3)}px)`;
    if (miniViewKey !== 'selecting') {
      miniViewKey = 'selecting'; layoutMiniArt();
      $('slot-panel').hidden = false; $('kuri-panel').hidden = true; $('rakko-panel').hidden = true; $('usagi-panel').hidden = true; $('weed-panel').hidden = true; $('kani-panel').hidden = true; $('shisa-panel').hidden = true;
      for (const id of ['lemon-tray', 'sticker-timing', 'mini-portrait']) $(id).hidden = true;
      $('mini-character').textContent = ''; $('mini-title').textContent = '오늘의 일손을 찾는 중…'; $('mini-copy').textContent = '이번에는 누구와 일하게 될까요?'; $('mini-reward').textContent = '';
    }
    $('mini-paused').hidden = !g.paused;
    miniActionButton.hidden = !g.paused; miniActionButton.disabled = false; miniActionButton.textContent = '계속하기';
    return;
  }
  const inner = g.inner;
  $('slot-panel').hidden = true;
  $('kuri-panel').hidden = !(inner instanceof KurimanjuGame); $('rakko-panel').hidden = !(inner instanceof RakkoGame); $('usagi-panel').hidden = !(inner instanceof UsagiGame); $('weed-panel').hidden = !(inner instanceof WeedGame); $('kani-panel').hidden = !(inner instanceof KaniGame); $('shisa-panel').hidden = !(inner instanceof ShisaGame);
    if (inner instanceof KaniGame) {
      for (const id of ['lemon-tray', 'sticker-timing', 'mini-portrait']) $(id).hidden = true;
      $('mini-character').textContent = '';
      if (!kaniMounted) {
        mountKaniPanel($('kani-panel'), i => { if (i === undefined) mini?.press(); else mini?.pressShelf?.(i); updateMini(); });
        kaniMounted = true;
      }
      renderKaniPanel(inner);
      const done = inner.phase === 'result';
      const key = `${inner.seed}:${inner.phase}:${inner.paused}`;
      if (key !== kaniState.key) {
        kaniState.key = key;
        $('mini-title').textContent = inner.phase === 'intro' ? '카니의 헌책방 정리' : done ? inner.reaction : '';
        $('mini-copy').textContent = inner.phase === 'intro' ? '책의 제목을 보고 알맞은 책장(동화★ / 요리● / 식물▲)을 ←/→로 고른 뒤 Space로 꽂거나, 책장을 직접 클릭·터치해 주세요!' : '';
        $('mini-paused').hidden = !inner.paused;
        $('mini-reward').textContent = done && inner.reward ? `동전 +${inner.coinReward} · 체력 +${inner.reward.stamina} · ${inner.reward.speedMultiplier}배 속도 ${inner.reward.seconds}초` : '';
      }
      miniActionButton.hidden = inner.phase === 'playing' && !inner.paused;
      miniActionButton.disabled = false;
      miniActionButton.textContent = inner.paused ? '계속하기' : inner.phase === 'intro' ? '준비됐어요! 시작' : '달리기로 돌아가기';
      if (['intro', 'result'].includes(inner.phase)) dropFocus();
      miniViewKey = ''; return;
    }
    if (inner instanceof ShisaGame) {
      for (const id of ['lemon-tray', 'sticker-timing', 'mini-portrait']) $(id).hidden = true;
      $('mini-character').textContent = '';
      if (!shisaMounted) {
        mountShisaPanel($('shisa-panel'), {
          choose: topping => { mini?.chooseTopping?.(topping); updateMini(); },
          serve: () => { mini?.press?.(); updateMini(); },
        });
        shisaMounted = true;
      }
      renderShisaPanel(inner);
      const done = inner.phase === 'result';
      const key = `${inner.seed}:${inner.phase}:${inner.paused}`;
      if (key !== shisaState.key) {
        shisaState.key = key;
        $('mini-title').textContent = inner.phase === 'intro' ? '시사의 라멘 낭랑 알바' : done ? inner.reaction : '';
        $('mini-copy').textContent = inner.phase === 'intro' ? '← / →로 토핑을 골라 Space로 담으세요. 클릭·터치도 가능해요. 순서와 상관없이 주문의 재료와 개수를 맞추면 자동 서빙!' : '';
        $('mini-paused').hidden = !inner.paused;
        $('mini-reward').textContent = done && inner.reward ? `동전 +${inner.coinReward} · 체력 +${inner.reward.stamina} · ${inner.reward.speedMultiplier}배 속도 ${inner.reward.seconds}초` : '';
      }
      miniActionButton.hidden = inner.phase === 'playing' && !inner.paused;
      miniActionButton.disabled = false;
      miniActionButton.textContent = inner.paused ? '계속하기' : inner.phase === 'intro' ? '준비됐어요! 시작' : '달리기로 돌아가기';
      if (['intro', 'result'].includes(inner.phase)) dropFocus();
      miniViewKey = ''; return;
    }
    if (inner instanceof UsagiGame) {
      for (const id of ['lemon-tray', 'sticker-timing', 'mini-portrait']) $(id).hidden = true;
      $('mini-character').textContent = '';
      if (!usagiMounted) {
        mountUsagiPanel($('usagi-panel'), side => { mini?.pressLane?.(side); updateMini(); });
        usagiMounted = true;
      }
      renderUsagiPanel(inner);
      const done = inner.phase === 'result';
      const key = `${inner.seed}:${inner.phase}:${inner.paused}`;
      if (key !== usagiState.key) {
        usagiState.key = key;
        $('mini-title').textContent = inner.phase === 'intro' ? '우사기의 신나는 댄스 타임' : done ? inner.reaction : '';
        $('mini-copy').textContent = inner.phase === 'intro' ? '양쪽에서 다가오는 음표가 가운데 목표(← / →)에 닿을 때, 방향키나 아래 버튼을 눌러주세요! (왼쪽: 우냐! / 오른쪽: 우랴!)' : '';
        $('mini-paused').hidden = !inner.paused;
        $('mini-reward').textContent = done && inner.reward ? `동전 +${inner.coinReward} · 체력 +${inner.reward.stamina} · ${inner.reward.speedMultiplier}배 속도 ${inner.reward.seconds}초` : '';
      }
      miniActionButton.hidden = inner.phase === 'playing' && !inner.paused;
      miniActionButton.disabled = false;
      miniActionButton.textContent = inner.paused ? '계속하기' : inner.phase === 'intro' ? '준비됐어요! 시작' : '달리기로 돌아가기';
      if (['intro', 'result'].includes(inner.phase)) dropFocus();
      miniViewKey = ''; return;
    }
    if (inner instanceof WeedGame) {
      for (const id of ['lemon-tray', 'sticker-timing', 'mini-portrait']) $(id).hidden = true;
      $('mini-character').textContent = '';
      if (!weedMounted) {
        mountWeedPanel($('weed-panel'), () => { mini?.press(); updateMini(); });
        weedMounted = true;
      }
      renderWeedPanel(inner);
      const done = inner.phase === 'result';
      const key = `${inner.seed}:${inner.phase}:${inner.paused}`;
      if (key !== weedState.key) {
        weedState.key = key;
        $('mini-title').textContent = inner.phase === 'intro' ? '하치와레의 풀뽑기 노동' : done ? inner.reaction : '';
        $('mini-copy').textContent = inner.phase === 'intro' ? '가운데 판정칸에 풀이 오면 [뽑기] 버튼이나 Space를 누르고, 꽃이 오면 가만히 지나가세요!' : '';
        $('mini-paused').hidden = !inner.paused;
        $('mini-reward').textContent = done && inner.reward ? `동전 +${inner.coinReward} · 체력 +${inner.reward.stamina} · ${inner.reward.speedMultiplier}배 속도 ${inner.reward.seconds}초` : '';
      }
      miniActionButton.hidden = inner.phase === 'playing' && !inner.paused;
      miniActionButton.disabled = false;
      miniActionButton.textContent = inner.paused ? '계속하기' : inner.phase === 'intro' ? '준비됐어요! 시작' : '달리기로 돌아가기';
      if (['intro', 'result'].includes(inner.phase)) dropFocus();
      miniViewKey = ''; return;
    }
  if (inner instanceof KurimanjuGame) {
    for (const id of ['lemon-tray', 'sticker-timing', 'mini-portrait']) $(id).hidden = true;
    $('mini-character').textContent = ''; $('kuri-portrait').hidden = !KURI_ART;
    const view = renderKurimanju(inner, kuriState);
    miniActionButton.hidden = false; miniActionButton.disabled = view.buttonDisabled; miniActionButton.textContent = view.buttonText;
    if (['intro', 'result'].includes(inner.phase)) dropFocus();
    miniViewKey = ''; return;
  }
  if (inner instanceof RakkoGame) {
    for (const id of ['lemon-tray', 'sticker-timing', 'mini-portrait']) $(id).hidden = true;
    $('mini-character').textContent = '';
    const view = renderRakko(inner, rakkoState);
    miniActionButton.hidden = false; miniActionButton.disabled = view.buttonDisabled; miniActionButton.textContent = view.buttonText;
    if (['intro', 'result'].includes(inner.phase)) dropFocus();
    miniViewKey = ''; return;
  }
  if (!(inner instanceof StickerGame)) return;
  const sg = inner;
  if (sg.phase === 'selecting') {
    const t = Math.min(1, sg.elapsed / MINI_RULES.selectionSeconds), steps = 12 + CHARACTERS.indexOf(sg.selected);
    $('slot-reel').style.transform = `translateY(${-132 * steps * (1 - (1 - t) ** 3)}px)`;
  }
  $('sticker-cursor').style.left = `${sg.cursor * 100}%`;
  $('mini-time-fill').style.width = `${sg.phase === 'playing' ? Math.max(0, 1 - sg.elapsed / MINI_RULES.roundSeconds) * 100 : 100}%`;
  const key = `${encounterId}:${sg.phase}:${sg.round}:${sg.results.join()}:${sg.paused}`;
  if (key === miniViewKey) return;
  miniViewKey = key; layoutMiniArt();
  $('slot-panel').hidden = sg.phase !== 'selecting';
  $('mini-portrait').hidden = sg.phase === 'selecting'; portrait($('mini-portrait'), sg.selected, 65);
  $('mini-character').textContent = sg.phase === 'selecting' ? '' : `${characterNames[sg.selected]}와 함께`;
  $('mini-paused').hidden = !sg.paused;
  $('lemon-tray').hidden = sg.phase === 'selecting';
  $('sticker-timing').hidden = !['playing', 'feedback'].includes(sg.phase);
  $('mini-reward').textContent = '';
  const titles = { selecting: '오늘의 일손을 찾는 중…', intro: '레몬에 스티커 붙이기', playing: '스티커가 레몬에 겹칠 때!', feedback: sg.lastHit ? '착! 잘 붙었어요' : '앗, 다음 레몬에 도전해요', result: '스티커 붙이기 완료!', countdown: '', done: '' };
  $('mini-title').textContent = titles[sg.phase];
  $('mini-copy').textContent = sg.phase === 'intro' ? '스티커가 레몬 위에 겹칠 때 버튼이나 Space를 한 번 눌러요. 레몬은 모두 5개!'
    : sg.phase === 'result' ? '작은 일을 마쳤어요. 달리기 화면으로 돌아가 준비한 뒤 출발해요.'
    : sg.phase === 'selecting' ? '이번에는 누구와 일하게 될까요?' : '레몬마다 한 번씩, 타이밍에 맞춰 붙여주세요.';
  $('sticker-round').textContent = `레몬 ${sg.round + 1} / 5`;
  for (let n = 0; n < lemons.length; n++) {
    // The result screen never reveals how many stickers stuck.
    const {cell, mark} = lemons[n], result = sg.phase === 'result' ? undefined : sg.results[n];
    cell.className = `lemon-cell${n === sg.round && sg.phase === 'playing' ? ' current' : ''}${result !== undefined ? ' done' : ''}${result === false ? ' missed' : ''}`;
    mark.hidden = result === undefined; mark.textContent = result ? '✓' : '×';
    cell.setAttribute('aria-label', `레몬 ${n + 1}${result === undefined ? '' : result ? ' 성공' : ' 실패'}`);
  }
  miniActionButton.hidden = sg.phase === 'selecting' && !sg.paused;
  miniActionButton.disabled = sg.phase === 'feedback' && !sg.paused;
  miniActionButton.textContent = sg.paused ? '계속하기' : sg.phase === 'intro' ? '준비됐어요! 시작' : sg.phase === 'result' ? '달리기로 돌아가기' : '스티커 붙이기';
  if (sg.phase === 'result' && sg.reward) $('mini-reward').textContent = `동전 +${sg.coinReward} · 체력 +${sg.reward.stamina} · ${sg.reward.speedMultiplier}배 속도 ${sg.reward.seconds}초`;
  if (['intro','result'].includes(sg.phase)) dropFocus();
}


// ============================================================================
// 인증(로그인 / 회원가입) 및 상점 UI 이벤트 바인딩
// ============================================================================
const authModal = $('auth-modal');
const btnOpenAuth = $('btn-open-auth');
const btnLogout = $('btn-logout');
const authClose = $('auth-close');
const tabLogin = $('tab-login');
const tabSignup = $('tab-signup');
const groupEmail = $('group-email');
const groupPw2 = $('group-pw2');
const authNickInput = $<HTMLInputElement>('auth-nick');
const authEmailInput = $<HTMLInputElement>('auth-email');
const authPwInput = $<HTMLInputElement>('auth-pw');
const authPw2Input = $<HTMLInputElement>('auth-pw2');
const authSubmit = $('auth-submit');
const authErrorMsg = $('auth-error-msg');

let isSignupMode = false;

function setAuthMode(signup: boolean) {
  isSignupMode = signup;
  tabLogin.classList.toggle('active', !signup);
  tabSignup.classList.toggle('active', signup);
  groupEmail.hidden = !signup;
  groupPw2.hidden = !signup;
  authSubmit.textContent = signup ? '회원가입' : '로그인';
  authErrorMsg.hidden = true;
  authErrorMsg.textContent = '';
}

btnOpenAuth?.addEventListener('click', () => {
  setAuthMode(false);
  authNickInput.value = '';
  authEmailInput.value = '';
  authPwInput.value = '';
  authPw2Input.value = '';
  authModal.hidden = false;
  setTimeout(() => {
    authNickInput.focus();
  }, 50);
});

authClose?.addEventListener('click', () => {
  authModal.hidden = true;
});

tabLogin?.addEventListener('click', () => {
  setAuthMode(false);
  setTimeout(() => authNickInput.focus(), 50);
});
tabSignup?.addEventListener('click', () => {
  setAuthMode(true);
  setTimeout(() => authNickInput.focus(), 50);
});

btnLogout?.addEventListener('click', async () => {
  const confirmed = await showCustomConfirm('정말 로그아웃 하시겠습니까?', '로그아웃', '👋');
  if (confirmed) {
    authService.logout();
  }
});

authSubmit?.addEventListener('click', async () => {
  const nick = authNickInput.value.trim();
  const email = authEmailInput.value.trim();
  const pw = authPwInput.value;
  const pw2 = authPw2Input.value;

  authErrorMsg.hidden = true;
  authErrorMsg.textContent = '';

  if (!nick) {
    showAuthError('아이디(닉네임)를 입력해 주세요.');
    return;
  }
  if (!pw) {
    showAuthError('비밀번호를 입력해 주세요.');
    return;
  }

  authSubmit.setAttribute('disabled', 'true');
  authSubmit.textContent = '처리 중…';

  try {
    if (isSignupMode) {
      if (!email) {
        showAuthError('이메일을 입력해 주세요.');
        return;
      }
      if (pw.length < 8) {
        showAuthError('비밀번호는 8자 이상이어야 합니다.');
        return;
      }
      if (pw !== pw2) {
        showAuthError('비밀번호 확인이 일치하지 않습니다.');
        return;
      }

      const res = await authService.signUp(nick, email, pw);
      if (res.ok) {
        authModal.hidden = true;
        await showCustomAlert('회원가입이 완료되었습니다!\n자동으로 로그인되었습니다.', '가입 완료', '🎉');
      } else {
        showAuthError(res.error || '회원가입에 실패했습니다.');
      }
    } else {
      const res = await authService.login(nick, pw);
      if (res.ok) {
        authModal.hidden = true;
      } else {
        showAuthError(res.error || '로그인에 실패했습니다.');
      }
    }
  } catch (err: any) {
    showAuthError(err.message || '네트워크 오류가 발생했습니다.');
  } finally {
    authSubmit.removeAttribute('disabled');
    authSubmit.textContent = isSignupMode ? '회원가입' : '로그인';
  }
});

// 로그인 / 회원가입 폼 내부 엔터 키 제출 처리
[authNickInput, authEmailInput, authPwInput, authPw2Input].forEach(input => {
  input?.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      authSubmit?.click();
    }
  });
});

function showAuthError(msg: string) {
  authErrorMsg.hidden = false;
  authErrorMsg.textContent = msg;
}

// ============================================================================
// 상점 UI 이벤트 및 렌더링
// ============================================================================
const shopModal = $('shop-modal');
const btnOpenShop = $('btn-open-shop');
const shopClose = $('shop-close');
const shopItemsContainer = $('shop-items-container');
const shopCoinsDisplay = $('shop-coins-display');
const shopMessage = $('shop-message');

btnOpenShop?.addEventListener('click', () => {
  renderShop();
  shopModal.hidden = false;
});

shopClose?.addEventListener('click', () => {
  shopModal.hidden = true;
});

function renderShop() {
  const user = authService.getUser();
  const currentCoins = user ? user.coins : 0;
  shopCoinsDisplay.textContent = String(currentCoins);
  shopMessage.hidden = true;
  shopMessage.textContent = '';

  const items = ShopManager.getItems();
  shopItemsContainer.innerHTML = '';

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'shop-item-card';

    const isOwned = user ? user.ownedSkins.includes(item.id) : false;
    const isEquipped = user ? user.equippedSkin === item.id : false;

    let actionBtnHtml = '';
    if (!user) {
      actionBtnHtml = `<button class="shop-action-btn buy" data-need-auth="true">로그인 필요</button>`;
    } else if (isEquipped) {
      actionBtnHtml = `<button class="shop-action-btn unequip" data-equip="${item.id}" title="클릭 시 장착 해제 (기본 스킨)">착용 중 (해제)</button>`;
    } else if (isOwned) {
      actionBtnHtml = `<button class="shop-action-btn equip" data-equip="${item.id}">착용하기</button>`;
    } else {
      actionBtnHtml = `<button class="shop-action-btn buy" data-buy="${item.id}">구매하기</button>`;
    }

    card.innerHTML = `
      <div class="shop-item-thumb" data-preview-skin="${item.id}" title="클릭하여 모션 미리보기">
        <img src="${item.icon}" alt="${item.name}"/>
      </div>
      <div class="shop-item-info">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        ${isOwned
          ? `<span class="shop-item-owned-badge">✓ 구매완료</span>`
          : `<span class="shop-item-price"><img src="/assets/coin.webp" alt="동전"/> ${item.price}개</span>`}
      </div>
      <div class="shop-item-action-area">${actionBtnHtml}</div>
    `;

    shopItemsContainer.appendChild(card);
  });

  // Attach thumb preview click events
  shopItemsContainer.querySelectorAll('[data-preview-skin]').forEach(thumb => {
    thumb.addEventListener('click', () => {
      const skinId = thumb.getAttribute('data-preview-skin')!;
      openSkinPreview(skinId);
    });
  });

  // Attach action button events
  shopItemsContainer.querySelectorAll('[data-need-auth]').forEach(btn => {
    btn.addEventListener('click', () => {
      shopModal.hidden = true;
      btnOpenAuth?.click();
    });
  });

  shopItemsContainer.querySelectorAll('[data-buy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-buy')!;
      const user = authService.getUser();
      const item = SHOP_ITEMS.find(i => i.id === id);
      if (!user) {
        showShopToast('상점을 이용하려면 먼저 로그인해 주세요.');
        return;
      }
      if (!item) return;

      if (user.coins < item.price) {
        await showCustomAlert(`소유한 코인이 부족해서 구매할 수 없습니다.\n(보유: ${user.coins}개 / 필요: ${item.price}개)`, '코인 부족', '🪙');
        showShopToast('소유한 코인이 부족해서 구매할 수 없습니다.');
        return;
      }

      const confirmed = await showCustomConfirm(`[${item.name}] 스킨을 동전 ${item.price}개로 정말 구매하시겠습니까?`, '스킨 구매 확인', '🛍️');
      if (!confirmed) return;

      const res = ShopManager.buyItem(id);
      showShopToast(res.message);
      if (res.ok) {
        await showCustomAlert(`"${item.name}" 스킨을 구매하여 착용했습니다!`, '구매 완료', '✨');
      }
      renderShop();
    });
  });

  shopItemsContainer.querySelectorAll('[data-equip]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-equip')!;
      currentTestSkin = 'none';
      const res = ShopManager.toggleEquip(id);
      showShopToast(res.message);
      renderShop();
      updateHomeHeroDisplay();
    });
  });
}

function showShopToast(msg: string) {
  shopMessage.hidden = false;
  shopMessage.textContent = msg;
}

// ============================================================================
// 상점 스킨 모션 미리보기 캔버스 애니메이션
// ============================================================================
const skinPreviewModal = $('skin-preview-modal');
const skinPreviewTitle = $('skin-preview-title');
const skinPreviewClose = $('skin-preview-close');
const skinPreviewCanvas = $<HTMLCanvasElement>('skin-preview-canvas');
const skinPreviewCtx = skinPreviewCanvas?.getContext('2d');
const skinPreviewTabBtns = document.querySelectorAll<HTMLButtonElement>('.preview-tab-btn');

interface SkinAssetConfig {
  name: string;
  runSrc: string;
  baseSrc: string;
  crouchSrc: string;
  glideSrc: string;
  idleSrc: string;
  crouchFrameW: number;
  crouchFrameH: number;
  glideAspectW: number;
  glideAspectH: number;
}

const SKIN_CONFIGS: Record<string, SkinAssetConfig> = {
  'momonga-kuromi': {
    name: '쿠로미 인형옷',
    runSrc: '/assets/momonga-kuromi-run.webp',
    baseSrc: '/assets/momonga-kuromi-base.webp',
    crouchSrc: '/assets/momonga-kuromi-crouch.webp',
    glideSrc: '/assets/momonga-kuromi-glide.webp',
    idleSrc: '/assets/momonga-kuromi-idle.webp',
    crouchFrameW: 192, crouchFrameH: 72,
    glideAspectW: 138, glideAspectH: 101
  },
  'momonga-kigurumi-chiikawa': {
    name: '치이카와 인형옷 스킨',
    runSrc: '/assets/momonga-chiikawa-run.webp',
    baseSrc: '/assets/momonga-chiikawa-base.webp',
    crouchSrc: '/assets/momonga-chiikawa-crouch.webp',
    glideSrc: '/assets/momonga-chiikawa-glide.webp',
    idleSrc: '/assets/momonga-chiikawa-idle.webp',
    crouchFrameW: 192, crouchFrameH: 72,
    glideAspectW: 138, glideAspectH: 101
  },
  'momonga-kigurumi-hachiware': {
    name: '하치와레 인형옷 스킨',
    runSrc: '/assets/momonga-hachiware-run.webp',
    baseSrc: '/assets/momonga-hachiware-base.webp',
    crouchSrc: '/assets/momonga-hachiware-crouch.webp',
    glideSrc: '/assets/momonga-hachiware-glide.webp',
    idleSrc: '/assets/momonga-hachiware-idle.webp',
    crouchFrameW: 192, crouchFrameH: 72,
    glideAspectW: 138, glideAspectH: 101
  },
  'momonga-hula': {
    name: '인어섬의 비밀 스킨',
    runSrc: '/assets/momonga-hula-run.webp',
    baseSrc: '/assets/momonga-hula-base.webp',
    crouchSrc: '/assets/momonga-hula-crouch.webp',
    glideSrc: '/assets/momonga-hula-glide.webp',
    idleSrc: '/assets/momonga-hula-idle.webp',
    crouchFrameW: 192, crouchFrameH: 72,
    glideAspectW: 138, glideAspectH: 101
  },
  'momonga-bat': {
    name: '할로윈 박쥐 인형옷',
    runSrc: '/assets/momonga-bat-run.webp',
    baseSrc: '/assets/momonga-bat-base.webp',
    crouchSrc: '/assets/momonga-bat-crouch.webp',
    glideSrc: '/assets/momonga-bat-glide.webp',
    idleSrc: '/assets/momonga-bat-idle.webp',
    crouchFrameW: 192, crouchFrameH: 72,
    glideAspectW: 138, glideAspectH: 101
  },
  'momonga-kigurumi-siren': {
    name: '세이렌 인형옷 스킨',
    runSrc: '/assets/momonga-siren-run.webp',
    baseSrc: '/assets/momonga-siren-base.webp',
    crouchSrc: '/assets/momonga-siren-crouch.webp',
    glideSrc: '/assets/momonga-siren-glide.webp',
    idleSrc: '/assets/momonga-siren-idle.webp',
    crouchFrameW: 192, crouchFrameH: 72,
    glideAspectW: 138, glideAspectH: 101
  },
  'momonga-kigurumi-small-monster': {
    name: '소형 몬스터 인형옷 스킨',
    runSrc: '/assets/momonga-small-monster-run.webp',
    baseSrc: '/assets/momonga-small-monster-base.webp',
    crouchSrc: '/assets/momonga-small-monster-crouch.webp',
    glideSrc: '/assets/momonga-small-monster-glide.webp',
    idleSrc: '/assets/momonga-small-monster-idle.webp',
    crouchFrameW: 192, crouchFrameH: 72,
    glideAspectW: 138, glideAspectH: 101
  },
  'momonga-kigurumi-usagi': {
    name: '우사기 인형옷 스킨',
    runSrc: '/assets/momonga-usagi-kigurumi-run.webp',
    baseSrc: '/assets/momonga-usagi-kigurumi-base.webp',
    crouchSrc: '/assets/momonga-usagi-kigurumi-crouch.webp',
    glideSrc: '/assets/momonga-usagi-kigurumi-glide.webp',
    idleSrc: '/assets/momonga-usagi-idle.webp',
    crouchFrameW: 192, crouchFrameH: 84,
    glideAspectW: 138, glideAspectH: 118
  },
  'momonga-kigurumi-dekatsuyo': {
    name: '데카츠요 인형옷 스킨',
    runSrc: '/assets/momonga-dekatsuyo-run.webp',
    baseSrc: '/assets/momonga-dekatsuyo-base.webp',
    crouchSrc: '/assets/momonga-dekatsuyo-crouch.webp',
    glideSrc: '/assets/momonga-dekatsuyo-glide.webp',
    idleSrc: '/assets/momonga-dekatsuyo-idle.webp',
    crouchFrameW: 192, crouchFrameH: 72,
    glideAspectW: 138, glideAspectH: 101
  },
  'momonga-kigurumi-anoko': {
    name: '아노코 인형옷 스킨',
    runSrc: '/assets/momonga-anoko-run.webp',
    baseSrc: '/assets/momonga-anoko-base.webp',
    crouchSrc: '/assets/momonga-anoko-crouch.webp',
    glideSrc: '/assets/momonga-anoko-glide.webp',
    idleSrc: '/assets/momonga-anoko-idle.webp',
    crouchFrameW: 208, crouchFrameH: 84,
    glideAspectW: 150, glideAspectH: 102
  },
  'momonga-magical': {
    name: '매지컬 차지 스킨',
    runSrc: '/assets/momonga-magical-run.webp',
    baseSrc: '/assets/momonga-magical-base.webp',
    crouchSrc: '/assets/momonga-magical-crouch.webp',
    glideSrc: '/assets/momonga-magical-glide.webp',
    idleSrc: '/assets/momonga-magical-idle.webp',
    crouchFrameW: 192, crouchFrameH: 74,
    glideAspectW: 138, glideAspectH: 101
  },
  'momonga-magical-dark': {
    name: '매지컬 차지 다크모드 스킨',
    runSrc: '/assets/momonga-magical-dark-run.webp',
    baseSrc: '/assets/momonga-magical-dark-base.webp',
    crouchSrc: '/assets/momonga-magical-dark-crouch.webp',
    glideSrc: '/assets/momonga-magical-dark-glide.webp',
    idleSrc: '/assets/momonga-magical-dark-idle.webp',
    crouchFrameW: 192, crouchFrameH: 74,
    glideAspectW: 138, glideAspectH: 101
  },
  'momonga-super-magical': {
    name: '초매지컬 파워업 스킨',
    runSrc: '/assets/momonga-super-magical-run.webp',
    baseSrc: '/assets/momonga-super-magical-base.webp',
    crouchSrc: '/assets/momonga-super-magical-crouch.webp',
    glideSrc: '/assets/momonga-super-magical-glide.webp',
    idleSrc: '/assets/momonga-super-magical-idle.webp',
    crouchFrameW: 192, crouchFrameH: 74,
    glideAspectW: 138, glideAspectH: 101
  }
};

let currentPreviewSkinId = '';
let currentPreviewMotion = 'run';
let previewAnimId: number | null = null;
let previewImages: Record<string, HTMLImageElement> = {};

function loadPreviewImages(cfg: SkinAssetConfig): Promise<void> {
  const sources = {
    run: cfg.runSrc,
    base: cfg.baseSrc,
    crouch: cfg.crouchSrc,
    glide: cfg.glideSrc
  };
  const entries = Object.entries(sources);
  let loaded = 0;
  return new Promise((resolve) => {
    entries.forEach(([key, src]) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        previewImages[key] = img;
        loaded++;
        if (loaded === entries.length) resolve();
      };
      img.onerror = () => {
        loaded++;
        if (loaded === entries.length) resolve();
      };
    });
  });
}

function openSkinPreview(skinId: string) {
  const cfg = SKIN_CONFIGS[skinId];
  const item = SHOP_ITEMS.find(i => i.id === skinId);
  if (!cfg || !item) return;

  currentPreviewSkinId = skinId;
  skinPreviewTitle.textContent = `${cfg.name} 모션`;
  
  // 1열: 대기 이미지 및 정보 세팅
  const idleImg = $('skin-preview-idle-img') as HTMLImageElement;
  if (idleImg) idleImg.src = cfg.idleSrc;

  const nameEl = $('skin-preview-name');
  if (nameEl) nameEl.textContent = item.name;

  const descEl = $('skin-preview-info-desc');
  if (descEl) descEl.textContent = item.desc;

  const priceBox = $('skin-preview-price-box');
  const actionWrap = $('skin-preview-action-wrap');
  const user = authService.getUser();
  const isOwned = user ? user.ownedSkins.includes(item.id) : false;
  const isEquipped = user ? user.equippedSkin === item.id : false;

  if (priceBox) {
    priceBox.innerHTML = isOwned
      ? `<span class="shop-item-owned-badge">✓ 구매완료</span>`
      : `<img src="/assets/coin.webp" alt="동전"/> ${item.price}개`;
  }

  if (actionWrap) {
    if (!user) {
      actionWrap.innerHTML = `<button class="shop-action-btn buy" data-preview-auth="true">로그인 필요</button>`;
    } else if (isEquipped) {
      actionWrap.innerHTML = `<button class="shop-action-btn unequip" data-preview-equip="${item.id}">착용 중 (해제)</button>`;
    } else if (isOwned) {
      actionWrap.innerHTML = `<button class="shop-action-btn equip" data-preview-equip="${item.id}">착용하기</button>`;
    } else {
      actionWrap.innerHTML = `<button class="shop-action-btn buy" data-preview-buy="${item.id}">구매하기</button>`;
    }

    actionWrap.querySelector('[data-preview-auth]')?.addEventListener('click', () => {
      skinPreviewModal.hidden = true;
      shopModal.hidden = true;
      btnOpenAuth?.click();
    });

    actionWrap.querySelector('[data-preview-buy]')?.addEventListener('click', async () => {
      if (!user) {
        showShopToast('상점을 이용하려면 먼저 로그인해 주세요.');
        return;
      }
      if (user.coins < item.price) {
        await showCustomAlert(`소유한 코인이 부족해서 구매할 수 없습니다.\n(보유: ${user.coins}개 / 필요: ${item.price}개)`, '코인 부족', '🪙');
        showShopToast('소유한 코인이 부족해서 구매할 수 없습니다.');
        return;
      }
      const confirmed = await showCustomConfirm(`[${item.name}] 스킨을 동전 ${item.price}개로 정말 구매하시겠습니까?`, '스킨 구매 확인', '🛍️');
      if (!confirmed) return;

      const res = ShopManager.buyItem(item.id);
      showShopToast(res.message);
      if (res.ok) {
        await showCustomAlert(`"${item.name}" 스킨을 구매하여 착용했습니다!`, '구매 완료', '✨');
      }
      renderShop();
      openSkinPreview(item.id);
    });

    actionWrap.querySelector('[data-preview-equip]')?.addEventListener('click', () => {
      currentTestSkin = 'none';
      const res = ShopManager.toggleEquip(item.id);
      showShopToast(res.message);
      renderShop();
      openSkinPreview(item.id);
      updateHomeHeroDisplay();
    });
  }

  skinPreviewModal.hidden = false;

  // Reset tab to run
  currentPreviewMotion = 'run';
  skinPreviewTabBtns.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-motion') === 'run');
  });

  loadPreviewImages(cfg).then(() => {
    startPreviewAnimation();
  });
}

function startPreviewAnimation() {
  if (previewAnimId) cancelAnimationFrame(previewAnimId);
  let startTime = performance.now();

  function loop(now: number) {
    const elapsed = (now - startTime) / 1000;
    renderPreviewFrame(elapsed);
    previewAnimId = requestAnimationFrame(loop);
  }
  previewAnimId = requestAnimationFrame(loop);
}

function renderPreviewFrame(elapsed: number) {
  if (!skinPreviewCtx || !skinPreviewCanvas) return;
  const cfg = SKIN_CONFIGS[currentPreviewSkinId];
  if (!cfg) return;

  const w = skinPreviewCanvas.width;
  const h = skinPreviewCanvas.height;
  skinPreviewCtx.clearRect(0, 0, w, h);

  // Draw soft floor line & shadow
  const floorY = h - 35;
  skinPreviewCtx.fillStyle = 'rgba(53, 83, 64, 0.12)';
  skinPreviewCtx.beginPath();
  skinPreviewCtx.ellipse(w / 2, floorY + 6, 70, 12, 0, 0, Math.PI * 2);
  skinPreviewCtx.fill();

  const motion = currentPreviewMotion;

  if (motion === 'run') {
    const img = previewImages.run;
    if (!img) return;
    const frameIndex = Math.floor(elapsed * 10) % 4;
    const frameW = 256;
    const frameH = 224;
    const destW = 160;
    const destH = (destW / frameW) * frameH;
    const bob = Math.abs(Math.sin(elapsed * 12)) * 5;
    skinPreviewCtx.drawImage(
      img,
      frameIndex * frameW, 0, frameW, frameH,
      (w - destW) / 2, floorY - destH - bob, destW, destH
    );
  } else if (motion === 'jump') {
    const img = previewImages.base;
    if (!img) return;
    const destW = 160;
    const destH = (destW / 256) * 217;
    const jumpOffset = Math.sin(elapsed * 3) * 20;
    skinPreviewCtx.drawImage(
      img,
      (w - destW) / 2, floorY - destH - 15 - Math.max(0, jumpOffset), destW, destH
    );
  } else if (motion === 'crouch') {
    const img = previewImages.crouch;
    if (!img) return;
    const frameIndex = Math.floor(elapsed * 8) % 4;
    const frameW = cfg.crouchFrameW;
    const frameH = cfg.crouchFrameH;
    const destW = 175;
    const destH = (destW / frameW) * frameH;
    skinPreviewCtx.drawImage(
      img,
      frameIndex * frameW, 0, frameW, frameH,
      (w - destW) / 2, floorY - destH, destW, destH
    );
  } else if (motion === 'glide') {
    const img = previewImages.glide;
    if (!img) return;
    const destW = 150;
    const destH = (destW / cfg.glideAspectW) * cfg.glideAspectH;
    const bob = Math.sin(elapsed * 4) * 6;
    skinPreviewCtx.drawImage(
      img,
      (w - destW) / 2, floorY - destH - 25 - bob, destW, destH
    );
  }
}

skinPreviewClose?.addEventListener('click', () => {
  skinPreviewModal.hidden = true;
  if (previewAnimId) {
    cancelAnimationFrame(previewAnimId);
    previewAnimId = null;
  }
});

skinPreviewTabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    skinPreviewTabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentPreviewMotion = btn.getAttribute('data-motion') || 'run';
  });
});

// ============================================================================
// 홈 화면 선택 스킨 캐릭터 렌더링 및 스킨 이름 표시
// ============================================================================
const homeHeroCanvas = $<HTMLCanvasElement>('home-hero-canvas');
const homeHeroCtx = homeHeroCanvas?.getContext('2d');
const homeHeroImg = $<HTMLImageElement>('home-hero-img');
const homeSkinBadge = $('home-skin-badge');
const homeRunImageCache: Record<string, HTMLImageElement> = {};

function getActiveSkinId(): { id: string; name: string; runSrc: string } {
  const user = authService.getUser();
  const equipped = user?.equippedSkin || 'default';

  // 1. Double-click test skin takes priority if active
  if (currentTestSkin !== 'none') {
    const testMap: Record<TestSkinType, { id: string; name: string; runSrc: string }> = {
      'none': { id: 'default', name: '기본 모몽가', runSrc: '' },
      'chiikawa': { id: 'momonga-kigurumi-chiikawa', name: '치이카와 인형옷', runSrc: '/assets/momonga-chiikawa-run.webp' },
      'hachiware': { id: 'momonga-kigurumi-hachiware', name: '하치와레 인형옷', runSrc: '/assets/momonga-hachiware-run.webp' },
      'usagi': { id: 'momonga-kigurumi-usagi', name: '우사기 인형옷', runSrc: '/assets/momonga-usagi-kigurumi-run.webp' },
      'siren': { id: 'momonga-kigurumi-siren', name: '세이렌 인형옷', runSrc: '/assets/momonga-siren-run.webp' },
      'kuromi': { id: 'momonga-kuromi', name: '쿠로미 인형옷', runSrc: '/assets/momonga-kuromi-run.webp' },
      'bat': { id: 'momonga-bat', name: '할로윈 박쥐 인형옷', runSrc: '/assets/momonga-bat-run.webp' },
      'small-monster': { id: 'momonga-kigurumi-small-monster', name: '소형 몬스터 인형옷', runSrc: '/assets/momonga-small-monster-run.webp' },
      'dekatsuyo': { id: 'momonga-kigurumi-dekatsuyo', name: '데카츠요 인형옷', runSrc: '/assets/momonga-dekatsuyo-run.webp' },
      'anoko': { id: 'momonga-kigurumi-anoko', name: '아노코 인형옷', runSrc: '/assets/momonga-anoko-run.webp' },
      'magical': { id: 'momonga-magical', name: '매지컬 차지', runSrc: '/assets/momonga-magical-run.webp' },
      'magical-dark': { id: 'momonga-magical-dark', name: '매지컬 다크', runSrc: '/assets/momonga-magical-dark-run.webp' },
      'super-magical': { id: 'momonga-super-magical', name: '초매지컬 파워업', runSrc: '/assets/momonga-super-magical-run.webp' },
      'hula': { id: 'momonga-hula', name: '인어섬의 비밀', runSrc: '/assets/momonga-hula-run.webp' }
    };
    return testMap[currentTestSkin] || { id: 'default', name: '기본 모몽가', runSrc: '' };
  }

  // 2. Equipped skin from shop
  if (equipped && equipped !== 'default') {
    // If equipped happens to be an asset path or legacy ID, normalize it
    const normalizedSkinId = equipped.startsWith('/assets/')
      ? (SHOP_ITEMS.find(item => item.preview === equipped || item.icon === equipped)?.id || equipped)
      : equipped;

    const shopItem = SHOP_ITEMS.find(item => item.id === normalizedSkinId);
    const cfg = SKIN_CONFIGS[normalizedSkinId];
    if (shopItem && cfg) {
      return { id: normalizedSkinId, name: shopItem.name, runSrc: cfg.runSrc };
    }
  }

  return { id: 'default', name: '기본 모몽가', runSrc: '' };
}

function updateHomeHeroDisplay() {
  try {
    const active = getActiveSkinId();

    if (active.id === 'default' || !active.runSrc) {
      // Show original default momonga illustration
      if (homeHeroCanvas) homeHeroCanvas.hidden = true;
      if (homeHeroImg) homeHeroImg.hidden = false;
      if (homeSkinBadge) homeSkinBadge.hidden = true;
      return;
    }

    // Show skin first running frame (256x224 frame 0)
    if (homeHeroImg) homeHeroImg.hidden = true;
    if (homeHeroCanvas) homeHeroCanvas.hidden = false;
    if (homeSkinBadge) {
      homeSkinBadge.hidden = false;
      homeSkinBadge.textContent = active.name;
    }

    if (!homeRunImageCache) return;

    let img = homeRunImageCache[active.runSrc];
    if (!img) {
      img = new Image();
      img.src = active.runSrc;
      homeRunImageCache[active.runSrc] = img;
      img.onload = () => drawHomeHeroFrame(img);
      img.onerror = () => {
        // Fallback to default illustration if skin image fails to load
        if (homeHeroCanvas) homeHeroCanvas.hidden = true;
        if (homeHeroImg) homeHeroImg.hidden = false;
        if (homeSkinBadge) homeSkinBadge.hidden = true;
      };
    } else if (img.complete && img.naturalWidth > 0) {
      drawHomeHeroFrame(img);
    } else {
      img.onload = () => drawHomeHeroFrame(img);
      img.onerror = () => {
        if (homeHeroCanvas) homeHeroCanvas.hidden = true;
        if (homeHeroImg) homeHeroImg.hidden = false;
        if (homeSkinBadge) homeSkinBadge.hidden = true;
      };
    }
  } catch (err) {
    console.warn('updateHomeHeroDisplay error:', err);
    if (homeHeroCanvas) homeHeroCanvas.hidden = true;
    if (homeHeroImg) homeHeroImg.hidden = false;
    if (homeSkinBadge) homeSkinBadge.hidden = true;
  }
}

function drawHomeHeroFrame(img: HTMLImageElement) {
  if (!homeHeroCtx || !homeHeroCanvas) return;
  homeHeroCtx.clearRect(0, 0, homeHeroCanvas.width, homeHeroCanvas.height);
  // Frame 0 of running spritesheet: 256x224
  homeHeroCtx.drawImage(
    img,
    0, 0, 256, 224,
    0, 0, homeHeroCanvas.width, homeHeroCanvas.height
  );
}

// User state subscription to update user bar
authService.subscribe((user: AuthUser | null) => {
  const guestInfo = $('user-info-guest');
  const loggedInfo = $('user-info-logged');
  const nickDisplay = $('user-nick-display');
  const coinsDisplay = $('user-coins-display');

  if (user) {
    guestInfo.hidden = true;
    loggedInfo.hidden = false;
    nickDisplay.textContent = user.nickname;
    coinsDisplay.textContent = String(user.coins);

    if (user.highScore && user.highScore > best) {
      best = user.highScore;
      try {
        localStorage.setItem('little-escape-best', String(best));
      } catch {
        /* optional */
      }
    }
  } else {
    guestInfo.hidden = false;
    loggedInfo.hidden = true;
  }
  updateHomeHeroDisplay();
});

// Initial draw on script load
updateHomeHeroDisplay();
