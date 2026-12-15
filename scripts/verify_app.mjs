import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'esbuild'

const root = process.cwd()
const tmpOut = path.join(root, 'scripts', '.verify_bundle.mjs')

const entrySource = `
export { default as minatoCatalog } from './src/data/minatoCatalog.json';
export { HIRAGANA_BASIC, KATAKANA_BASIC } from './src/data/kanaData.ts';
export { LESSONS } from './src/data/lessonsData.ts';
export { KANJI_LIST, VOCAB_LIST } from './src/data/kanjiVocabData.ts';
export { GRAMMAR_POINTS, GRAMMAR_COMPARISONS, VERBS } from './src/data/grammarData.ts';
export { READING_PASSAGES } from './src/data/immersionData.ts';
export { PLACEMENT_QUESTIONS, evaluatePlacement } from './src/data/placementTest.ts';
export { WORLD_LANGUAGES_LIST, WORLD_LANGUAGES_MAP, STUDY_LANGUAGE_META } from './src/data/worldLanguagesData.ts';
export { conjugateVerb, generateConjugationQuestion } from './src/utils/conjugator.ts';
export { createInitialCard, reviewCard, isDue, previewIntervals } from './src/utils/srs.ts';
export { encodeSyncCode, decodeSyncCode, getDefaultProgress, loadProgress, saveProgress, normalizeProgress } from './src/utils/storage.ts';
export { registerAccount, loginAccount, logoutAccount, importSyncCode, getActiveAccount } from './src/utils/auth.ts';
export { normalizeTargetLevel, formatTargetGoal, formatExamForTarget } from './src/utils/targetGoal.ts';
`

await build({
  stdin: {
    contents: entrySource,
    resolveDir: root,
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: tmpOut,
})

try {
  const mod = await import(pathToFileURL(tmpOut).href)

  // 1. Minato catalog assertions
  const cat = mod.minatoCatalog
  assert.ok(cat.courses.length >= 110, `Expected >= 110 courses, got ${cat.courses.length}`)
  const frCourses = cat.courses.filter((c) => c.language === 'Français')
  assert.equal(frCourses.length, 4, `Expected 4 French courses, got ${frCourses.length}`)
  const ids = new Set(cat.courses.map((c) => c.id))
  for (const keyId of ['KC26_MGRS_A101_FR02', 'KC26_MGRS_A205_EN02', 'KC26_ANBS_B1B2_JA02']) {
    assert.ok(ids.has(keyId), `Missing key course ${keyId}`)
  }
  assert.equal(
    cat.courses.filter((c) => !c.title || !c.title.trim()).length,
    0,
    'Empty course title found'
  )

  // 2. Conjugator assertions (traps & irregulars)
  const iku = mod.conjugateVerb('行く', 'godan')
  assert.equal(iku.te, '行って')
  assert.equal(iku.ta, '行った')
  assert.equal(iku.tara, '行ったら')

  const kau = mod.conjugateVerb('買う', 'godan')
  assert.equal(kau.nai, '買わない')
  assert.equal(kau.te, '買って')

  const kaeru = mod.conjugateVerb('帰る', 'godan')
  assert.equal(kaeru.nai, '帰らない')
  assert.equal(kaeru.te, '帰って')

  const taberu = mod.conjugateVerb('食べる', 'ichidan')
  assert.equal(taberu.nai, '食べない')
  assert.equal(taberu.te, '食べて')
  assert.equal(taberu.potential, '食べられる')

  const suru = mod.conjugateVerb('する', 'suru')
  assert.equal(suru.nai, 'しない')
  assert.equal(suru.potential, 'できる')
  assert.equal(suru.te, 'して')

  const kuru = mod.conjugateVerb('来る', 'kuru')
  assert.equal(kuru.nai, 'こない')
  assert.equal(kuru.masu, 'きます')
  assert.equal(kuru.te, 'きて')

  assert.equal(mod.conjugateVerb('話す', 'godan').te, '話して')
  assert.equal(mod.conjugateVerb('飲む', 'godan').te, '飲んで')
  assert.equal(mod.conjugateVerb('待つ', 'godan').te, '待って')

  // 3. SRS SM-2 progression & lapse reset
  const now = 1_700_000_000_000
  let card = mod.createInitialCard('test-1', now)
  assert.equal(mod.isDue(card, now), true)
  card = mod.reviewCard(card, 3, now)
  assert.equal(card.repetition, 1)
  assert.equal(card.interval, 1)
  card = mod.reviewCard(card, 3, now + 86_400_000)
  assert.equal(card.repetition, 2)
  assert.equal(card.interval, 6)
  card = mod.reviewCard(card, 4, now + 7 * 86_400_000)
  assert.ok(card.interval > 6)
  card = mod.reviewCard(card, 1, now + 20 * 86_400_000)
  assert.equal(card.repetition, 0)
  assert.equal(card.interval, 0)
  assert.equal(card.lapses, 1)

  // 4. Japanese datasets completeness
  assert.equal(mod.HIRAGANA_BASIC.length, 46)
  assert.equal(mod.KATAKANA_BASIC.length, 46)
  assert.equal(mod.LESSONS.length, 16)
  for (const lvl of ['A1', 'A2', 'B1', 'B2']) {
    assert.equal(mod.LESSONS.filter((l) => l.level === lvl).length, 4)
  }
  assert.ok(mod.KANJI_LIST.length >= 100)
  assert.ok(mod.VOCAB_LIST.length >= 160)
  assert.ok(mod.GRAMMAR_POINTS.length >= 40)
  assert.equal(mod.READING_PASSAGES.length, 8)
  assert.equal(mod.PLACEMENT_QUESTIONS.length, 12)

  // 5. Four World Languages (ES, KO, RU, ZH)
  assert.equal(mod.WORLD_LANGUAGES_LIST.length, 4)
  for (const langId of ['es', 'ko', 'ru', 'zh']) {
    const pack = mod.WORLD_LANGUAGES_MAP[langId]
    assert.ok(pack, `Missing language pack ${langId}`)
    assert.equal(pack.lessons.length, 4, `${langId} lessons must be 4`)
    for (const lvl of ['A1', 'A2', 'B1', 'B2']) {
      assert.ok(
        pack.lessons.some((l) => l.level === lvl),
        `${langId} missing lesson for level ${lvl}`
      )
    }
    assert.equal(pack.vocab.length, 20, `${langId} vocab must be 20`)
    assert.ok(pack.scriptItems.length >= 20, `${langId} scriptItems must be >= 20`)
    assert.equal(pack.grammar.length, 8, `${langId} grammar must be 8`)
    assert.equal(pack.readings.length, 2, `${langId} readings must be 2`)
  }

  // Unique ID checks across Japanese & World Languages
  const checkUnique = (arr, label) => {
    const set = new Set()
    for (const item of arr) {
      assert.ok(!set.has(item.id), `Duplicate ID ${item.id} in ${label}`)
      set.add(item.id)
    }
  }
  const lessonVocab = mod.LESSONS.flatMap((l) => l.vocab)
  checkUnique([...mod.KANJI_LIST, ...mod.VOCAB_LIST, ...lessonVocab], 'JA_COMBINED_SRS_POOL')
  for (const pack of mod.WORLD_LANGUAGES_LIST) {
    checkUnique(pack.scriptItems, `${pack.id}.scriptItems`)
    checkUnique(pack.lessons, `${pack.id}.lessons`)
    checkUnique(pack.vocab, `${pack.id}.vocab`)
    checkUnique(pack.grammar, `${pack.id}.grammar`)
    checkUnique(pack.readings, `${pack.id}.readings`)
  }

  // 6. Account registration, login, progress isolation & JPB2 sync code
  const guestProg = mod.getDefaultProgress()
  guestProg.xp = 120
  guestProg.completedLessonIds = ['a1-1']

  const reg1 = await mod.registerAccount({
    username: 'AliceJP',
    email: 'alice@example.fr',
    password: 'secret123',
    startingLevel: 'A2',
    targetLevel: 'B2',
    avatarColor: '#1E3A5F',
    guestProgress: guestProg,
    migrateGuest: true,
  })
  assert.equal(reg1.ok, true)
  assert.equal(reg1.progress.xp, 120)
  assert.equal(reg1.progress.currentLevel, 'A2')
  assert.deepEqual(reg1.progress.completedLessonIds, ['a1-1'])

  const badLogin = await mod.loginAccount('alice@example.fr', 'wrongpass')
  assert.equal(badLogin.ok, false)

  // Register second account without migrating guest -> isolated progress
  const reg2 = await mod.registerAccount({
    username: 'BobMulti',
    email: 'bob@example.fr',
    password: 'password456',
    startingLevel: 'A1',
    targetLevel: 'B1',
    avatarColor: '#C83E2B',
    migrateGuest: false,
  })
  assert.equal(reg2.ok, true)
  assert.equal(reg2.progress.xp, 0)
  assert.equal(reg2.progress.completedLessonIds.length, 0)

  // Modify Bob's Spanish progress & encode sync code
  reg2.progress.xp = 77
  reg2.progress.worldLanguages.es.completedLessonIds.push('es-l-1')
  mod.saveProgress(reg2.progress, reg2.account.id)

  const syncCode = mod.encodeSyncCode(reg2.account, reg2.progress)
  assert.ok(syncCode.startsWith('JPB2:'))

  // Log back in as Alice via username & confirm Alice stays isolated at 120 XP
  const loginAlice = await mod.loginAccount('AliceJP', 'secret123')
  assert.equal(loginAlice.ok, true)
  assert.equal(loginAlice.progress.xp, 120)

  // Restore Bob via sync code
  const imported = mod.importSyncCode(syncCode)
  assert.equal(imported.ok, true)
  assert.equal(imported.account.username, 'BobMulti')
  assert.equal(imported.progress.xp, 77)
  assert.deepEqual(imported.progress.worldLanguages.es.completedLessonIds, ['es-l-1'])

  // 6b. TargetLevel B1 / B2 / B1_B2 support & sync roundtrip
  assert.equal(mod.normalizeTargetLevel('B1'), 'B1')
  assert.equal(mod.normalizeTargetLevel('B2'), 'B2')
  assert.equal(mod.normalizeTargetLevel('B1_B2'), 'B1_B2')
  assert.equal(mod.normalizeTargetLevel('invalid'), 'B2')
  assert.equal(mod.formatTargetGoal('B1_B2'), 'B1 et B2')
  assert.equal(mod.formatExamForTarget('ja', 'B1_B2'), 'JLPT N3 & N2')

  const reg3 = await mod.registerAccount({
    username: 'ClaireDual',
    email: 'claire@example.fr',
    password: 'password789',
    startingLevel: 'A1',
    targetLevel: 'B1_B2',
    avatarColor: '#2E6F4E',
    migrateGuest: false,
  })
  assert.equal(reg3.ok, true)
  assert.equal(reg3.progress.targetLevel, 'B1_B2')
  reg3.progress.worldLanguages.ko.targetLevel = 'B1_B2'
  const syncDual = mod.encodeSyncCode(reg3.account, reg3.progress)
  const importedDual = mod.importSyncCode(syncDual)
  assert.equal(importedDual.ok, true)
  assert.equal(importedDual.progress.targetLevel, 'B1_B2')
  assert.equal(importedDual.progress.worldLanguages.ko.targetLevel, 'B1_B2')

  // 7. Google Sites artifacts presence & B1-B2 cleanup check
  const singlefilePath = path.join(root, 'dist-singlefile', 'index.html')
  assert.ok(
    fs.existsSync(singlefilePath),
    'Missing dist-singlefile/index.html (run npm run build:google-sites)'
  )
  const singlefileHtml = fs.readFileSync(singlefilePath, 'utf8')
  assert.equal(
    singlefileHtml.includes('Objectif 0 → B1–B2'),
    false,
    'Legacy string "Objectif 0 → B1–B2" found in dist-singlefile/index.html'
  )
  assert.equal(
    singlefileHtml.includes('Objectif : 0 → B1–B2'),
    false,
    'Legacy string "Objectif : 0 → B1–B2" found in dist-singlefile/index.html'
  )
  assert.ok(
    fs.existsSync(path.join(root, 'google-sites', 'Code.gs')),
    'Missing google-sites/Code.gs'
  )

  console.log('ALL VERIFICATION CHECKS PASSED:')
  console.log(`- Minato catalog: ${cat.courses.length} courses (${frCourses.length} FR)`)
  console.log('- 4 World Languages (ES, KO, RU, ZH): complete A1-B2 + scripts + vocab + readings')
  console.log('- Auth accounts, TargetLevel (B1 / B2 / B1_B2), progress isolation & JPB2 sync code: OK')
  console.log('- Google Sites packaging (dist-singlefile/index.html & google-sites/Code.gs): OK')
} finally {
  if (fs.existsSync(tmpOut)) {
    fs.unlinkSync(tmpOut)
  }
}
