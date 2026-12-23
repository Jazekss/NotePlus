/* Valodas: lv / en / ru. Sākotnēji – pēc sistēmas valodas, pēc tam – lietotāja izvēle. */
const I18n = (() => {
  const LANGS = {
    lv: { name: 'Latviešu', locale: 'lv-LV' },
    en: { name: 'English', locale: 'en-GB' },
    ru: { name: 'Русский', locale: 'ru-RU' }
  };

  const D = {
    lv: {
      'updNew': 'Pieejama Note+ {0}', 'updNewText': 'Tev ir versija {0}.', 'updReady': 'Note+ {0} ir gatava', 'updReadyText': 'Jaunā versija ir lejupielādēta (tev ir {0}). Pārstartē, un Note+ atjaunosies pats – piezīmes paliek.', 'updRestart': 'Pārstartēt tagad', 'updAfterClose': 'Aizverot', 'updWillInstall': 'Jaunā versija tiks uzstādīta, kad aizvērsi Note+', 'updLater': 'Vēlāk', 'updNotes': 'Kas jauns',
      'imgDragHint': 'Attēlu ievelc vai iekopē piezīmē', 'txtWarnQ': 'Noformējums un attēli netiks iekļauti', 'txtWarnBody': 'Txt failā var būt tikai teksts. Lai saglabātu arī noformējumu un attēlus, eksportē kā Markdown.', 'txtWarnOk': 'Eksportēt tekstu', 'exportAsMd': 'Eksportēt kā Markdown', 'txtWarnSave': 'Saglabāt tekstu',
      'fileFmtSaveBody': 'Failā <b>{0}</b> tiks saglabāts tikai teksts. Noformējums un attēli paliks šajā Note+ cilnē.', 'fileSavedText': 'Saglabāts tikai teksts: {0}', 'fileFmtOnlyHere': 'Noformējums un attēli ir tikai šajā cilnē – aizverot tie pazudīs.', 'fileFmtCloseQ': 'Aizvērt {0}?', 'fileFmtClose': 'Aizvērt bez tiem', 'fileMakePlain': 'Noņemt noformējumu un attēlus', 'fileNoImages': 'Šajā failā var būt tikai teksts', 'fileNoFormatBig': 'Fails ir pārāk liels noformēšanai',
      'fileSaveKey': 'Saglabāt failā (Ctrl+S)', 'fileDirty': 'Nav saglabāts failā (Ctrl+S)', 'fileClean': 'Saglabāts failā', 'fileSaved': 'Saglabāts: {0}', 'fileDontSave': 'Nesaglabāt', 'fileCloseQ': 'Saglabāt izmaiņas failā {0}?', 'fileCloseBody': 'Izmaiņas failā vēl nav ierakstītas. Pats fails diskā paliek jebkurā gadījumā.',
      'fileConflictQ': 'Failu mainījusi cita programma', 'fileConflictBody': '<b>{0}</b> diskā vairs nav tāds, kāds tika atvērts. Pārrakstīt to ar tekstu no Note+ vai ielādēt jauno saturu no diska (izmaiņas Note+ pazudīs)?', 'fileOverwrite': 'Pārrakstīt', 'fileReload': 'Ielādēt no diska', 'fileReloaded': '{0}: ielādēts jaunākais saturs no diska', 'fileChangedNote': '{0}: failu mainījusi cita programma. Tavas izmaiņas paliek, saglabājot jautāšu.',
      'fileMissing': 'Fails vairs nav atrodams', 'fileCreateBody': '{0}<br><br>Teksts Note+ ir saglabājies. Izveidot failu no jauna?', 'fileDenied': 'Nav piekļuves šim failam vai mapei', 'fileReadonly': 'Fails ir tikai lasāms', 'fileBusy': 'Failu šobrīd izmanto cita programma', 'fileType': 'Šāda veida failu Note+ nerediģē', 'fileBinary': 'Tas nav teksta fails', 'fileBig': 'Fails ir lielāks par 5 MB', 'fileNotAllowed': 'Atver šo failu vēlreiz no WinXplorer', 'fileOpenFailed': '{0}: {1}', 'fileProblem': '{0}: {1}', 'fileSaveFailed': 'Neizdevās saglabāt {0}', 'fileKept': 'Teksts Note+ ir saglabājies.',
      'fileEncodeQ': 'Mainīt faila kodējumu?', 'fileEncodeBody': '<b>{0}</b> ir ANSI kodējumā (1257), kurā nav dažu ievadīto rakstzīmju. Saglabāt kā UTF-8?', 'fileEncodeOk': 'Saglabāt kā UTF-8', 'updDownload': 'Lejupielādēt',
      'syncDirTitle': 'Kā pārnest datus?', 'syncDirBoth': 'Abos virzienos', 'syncDirBothSub': 'Telefona ieraksti uz datoru, datora projekti uz telefonu', 'syncDirToPc': 'Telefons → Dators', 'syncDirToPcSub': 'Tikai pievienot datoram; telefonā nekas nemainās', 'syncDirToPhone': 'Dators → Telefons', 'syncDirToPhoneSub': 'Tikai saņemt no datora; nenosūtītais telefonā paliek', 'clearSent': 'Notīrīt sinhronizācijas atzīmes', 'syncSentMark': 'Pārnests uz datoru',
      'syncLanAsk': 'Atļauj Note+ piekļuvi lokālajam tīklam – tā telefons var sazināties ar datoru.', 'syncLanDenied': 'Bez atļaujas “Piekļuve lokālajam tīklam” telefons nevar sazināties ar datoru. Atļauj to Iestatījumi → Programmas → Note+ → Atļaujas.',
      'syncPhone': 'Sinhronizēt ar telefonu', 'syncScanHint': 'Telefonā atver Note+ un nospied QR pogu. Abām ierīcēm jābūt vienā Wi-Fi tīklā.', 'syncFirewall': 'Ja Windows jautā par ugunsmūri – atļauj privātajos tīklos.', 'syncWaiting': 'Gaida telefonu…', 'syncPickOnPhone': 'Telefonā izvēlies šo skaitli', 'syncConnected': 'Savienots ✓', 'syncPrepPhone': 'Telefons sagatavo izmaiņas…', 'syncReviewTitle': 'Izmaiņas no telefona', 'syncNewItem': 'Jauns no telefona', 'syncAdded': n => `+${n} ${n % 10 === 1 && n % 100 !== 11 ? 'rinda' : 'rindas'}`, 'syncApproveSel': 'Apstiprināt izvēlētās', 'syncApproveAll': 'Apstiprināt visas', 'syncRejectAll': 'Noraidīt visas', 'syncSentWait': 'Gatavs – telefons saņem datus…', 'syncDone': 'Sinhronizēts ✓', 'syncSummaryPc': (a, b) => `No telefona pievienoti: ${a}. Uz telefonu nosūtīti jauni: ${b}.`, 'syncSummaryPhone': (a, b) => `Uz datoru nosūtīti: ${a}. No datora saņemti jauni: ${b}.`, 'syncEnded': 'Sinhronizācija beigusies.', 'syncIdle': 'Sinhronizācija apturēta – 5 minūtes nekas nenotika.', 'syncWrong': 'Nepareizs skaitlis – sesija beigta. Sāc no jauna.', 'syncScan': 'Skenēt QR kodu', 'syncEnterCode': 'Ievadīt kodu', 'syncPhoneHint': 'Datorā Note+ nospied sinhronizācijas pogu augšā un noskenē QR kodu. Abām ierīcēm jābūt vienā Wi-Fi tīklā.', 'syncConnecting': 'Savienojas…', 'syncPickTitle': 'Kurš skaitlis redzams datorā?', 'syncNoConn': 'Neizdevās savienoties ar datoru. Pārbaudi, vai abas ierīces ir vienā Wi-Fi un vai Windows ugunsmūris atļauj Note+.', 'syncFirstTitle': 'Pirmā sinhronizācija – izvēlies, ko kopēt', 'syncFromPc': 'No datora uz telefonu', 'syncToPc': 'No telefona uz datoru', 'syncFull': 'Ar saturu', 'syncShell': 'Tukšs', 'syncStart': 'Sinhronizēt', 'syncWaitPc': 'Gaida apstiprinājumu datorā…', 'syncNothing': 'Nav ko sinhronizēt.', 'syncPcDeleted': 'Dzēsts datorā', 'syncErr': 'Sinhronizācijas kļūda: {0}', 'syncBadCode': 'Nepareizs kods.', 'syncAgain': 'Mēģināt vēlreiz', 'clearImport': 'Notīrīt importa atzīmes', 'modeForPc': 'Priekš datora',
      'search': 'Meklēt', 'sync': 'Sinhronizēt ar datoru', 'syncSoon': 'Sinhronizācija būs nākamajā versijā', 'menu': 'Izvēlne', 'themeLight': 'Gaišā tēma', 'themeDark': 'Tumšā tēma', 'website': 'Mājaslapa',
      'updInstallFailed': 'Neizdevās instalēt jauno versiju: {0}',
      'imgNext': 'Turpināt zem attēla', 'imgWrapLeft': 'Attēls pa kreisi, teksts blakus', 'imgWrapRight': 'Attēls pa labi, teksts blakus', 'imgWrapNone': 'Attēls visā rindā', 'imgRemove': 'Noņemt attēlu', 'imgCopyAll': 'Kopēt visus attēlus', 'imgCopySel': 'Kopēt iezīmētos', 'imgRemoveSel': 'Noņemt iezīmētos', 'imgCopy': 'Kopēt attēlu', 'imgPick': 'Iezīmēt', 'imgCopied': n => n === 1 ? 'Attēls nokopēts' : `Nokopēti attēli: ${n}`, 'imgRemoved': n => n === 1 ? 'Attēls noņemts' : `Noņemti attēli: ${n}`, 'undo': 'Atsaukt', 'backAgain': 'Nospied vēlreiz, lai aizvērtu', 'gStyle': 'Teksta stils', 'gColor': 'Teksta un fona krāsa', 'gList': 'Saraksti', 'gCode': 'Kods', 'gSize': 'Teksta izmērs', 'colText': 'Teksts', 'colBack': 'Fons', 'monoFont': 'Vienāda platuma fonts', 'imgOfRow': 'Rinda {0} – klikšķis: palielināt', 'imgToSide': 'Pārcelt uz sānu joslu', 'allImgsToSide': 'Visus attēlus uz sānu joslu', 'copyWithImagesKey': 'Kopēt ar attēliem (Ctrl+Shift+C)',
      'copyTextOnly': 'Kopēt (tikai teksts)', 'copyWithImages': 'Kopēt ar attēliem', 'cut': 'Izgriezt', 'copiedWithImages': n => n === 1 ? 'Nokopēts ar 1 attēlu' : `Nokopēts ar ${n} attēliem`, 'copyFailed': 'Neizdevās nokopēt: {0}',
      'modeNotes': 'Piezīmes', 'modeProjects': 'Projekti', 'modeTitle': 'Piezīmes – vienkārša piezīmju grāmatiņa ar cilnēm; Projekti – kartiņas ar projektiem',
      'back': 'Uz sākumu (Alt+←)',
      'renameHint': 'Klikšķini, lai pārsauktu',
      'searchHome': 'Meklēt piezīmēs…  (Ctrl+F)',
      'searchTab': 'Meklēt šajā cilnē…  (Ctrl+F)',
      'findPrev': 'Iepriekšējais (Shift+Enter)',
      'findNext': 'Nākamais (Enter)',
      'export': 'Eksportēt (.md / .txt)',
      'theme': 'Gaišs / tumšs režīms',
      'language': 'Valoda',
      'newNote': 'Jauns projekts (Ctrl+N)',
      'minimize': 'Minimizēt', 'maximize': 'Maksimizēt', 'close': 'Aizvērt',
      'sort': 'Kārtot', 'sortUpdated': 'pēc izmaiņām', 'sortTitle': 'pēc nosaukuma', 'sortCreated': 'pēc izveides',
      'view': 'Skats (arī Ctrl + peles ritulis)',
      'viewList': 'Saraksts', 'viewSmall': 'Mazas kartiņas', 'viewMedium': 'Vidējas kartiņas', 'viewLarge': 'Lielas kartiņas',
      'addCategory': 'Kategorija', 'addCategoryTitle': 'Jauna kategorija (piem., Darbs / Savi)',
      'blockStyle': 'Rindas stils', 'text': 'Teksts', 'h1': 'Virsraksts 1', 'h2': 'Virsraksts 2', 'h3': 'Virsraksts 3',
      'bold': 'Treknraksts (Ctrl+B)', 'italic': 'Slīpraksts (Ctrl+I)', 'underline': 'Pasvītrots (Ctrl+U)', 'strike': 'Pārsvītrots (Ctrl+Shift+X)',
      'foreColor': 'Teksta krāsa', 'backColor': 'Iekrāsot fonu (Ctrl+Shift+H)', 'clearFormat': 'Notīrīt formatējumu',
      'ul': 'Punkti (rindas sākumā: “- ”)', 'ol': 'Numurēts saraksts (rindas sākumā: “1. ”)', 'ola': 'Saraksts ar burtiem (rindas sākumā: “a. ”)',
      'check': 'Uzdevumu saraksts (rindas sākumā: “[] ”)', 'inlineCode': 'Kods rindā (Ctrl+E)',
      'codeBlock': 'Koda bloks (Ctrl+Shift+K vai “``` ”)', 'cmdBlock': 'Komandas bloks (Ctrl+Shift+M vai “$$ ”)',
      'image': 'Ievietot attēlu (vai ielīmē / ievelc)', 'hr': 'Atdalītājlīnija',
      'zoom': 'Teksta izmērs (Ctrl + peles ritulis, Ctrl+0 – atiestatīt)', 'font': 'Pamatteksta fonts: parasts / monospace',
      'newTab': 'Jauna cilne (Ctrl+T)', 'cancel': 'Atcelt', 'ok': 'Labi',
      'noColor': 'Bez krāsas', 'otherColor': 'Cita krāsa',
      'copy': 'Kopēt', 'copyBlock': 'Kopēt šo teksta bloku', 'copiedAgo': 'Nokopēts {0}', 'copiedToast': 'Nokopēts',
      'zoomToast': 'Teksta izmērs: {0}%',
      'newNoteCard': 'Jauns projekts', 'emptyNote': 'Tukšs – klikšķini, lai sāktu rakstīt', 'actions': 'Darbības',
      'noResults': 'Nekas netika atrasts pēc “{0}”', 'untitled': 'Bez nosaukuma',
      'created': 'Izveidots {0}', 'updated': 'Mainīts {0}', 'unsaved': 'Nav saglabāts',
      'open': 'Atvērt', 'rename': 'Pārsaukt', 'changeLogo': 'Mainīt logotipu…', 'removeLogo': 'Noņemt logotipu',
      'exportMd': 'Eksportēt .md', 'exportTxt': 'Eksportēt .txt', 'duplicate': 'Dublēt', 'dataFolder': 'Datu mape',
      'delete': 'Dzēst', 'moveTo': 'Pārvietot uz', 'dataHere': 'Dati glabājas šeit',
      'newNoteTitle': 'Jauns projekts', 'newNotePrompt': 'Projekta nosaukums:', 'newProject': 'Jauns projekts', 'selectAll': 'Atlasīt visu', 'paste': 'Ielīmēt', 'copyPlain': 'Kopēt', 'create': 'Izveidot',
      'renameNote': 'Pārsaukt piezīmi', 'save': 'Saglabāt', 'copySuffix': ' (kopija)',
      'deleteNote': 'Dzēst piezīmi?', 'deleteNoteBody': '“{0}” tiks pārvietota uz atkritni (mape <b>_trash</b> datu mapē).',
      'inboxAdded': 'Pievienots no Brauzer: {0}', 'defaultTab': 'Piezīmes', 'tabN': 'Cilne {0}', 'tabRenameHint': 'Dubultklikšķis – pārsaukt',
      'closeTab': 'Aizvērt (dzēst) cilni', 'duplicateTab': 'Dublēt cilni', 'exportTabMd': 'Eksportēt cilni .md',
      'exportTabTxt': 'Eksportēt cilni .txt', 'deleteTab': 'Dzēst cilni', 'deleteTabQ': 'Dzēst cilni?',
      'deleteTabBody': 'Cilne “{0}” un tās saturs tiks dzēsts.', 'clearCopied': 'Notīrīt kopēšanas atzīmes',
      'saving': 'Saglabā…', 'saved': 'Saglabāts', 'saveFailed': 'Neizdevās saglabāt: {0}', 'loadFailed': 'Neizdevās ielādēt: {0}',
      'line': 'Rinda {0} / {1}', 'words': '{0} vārdi', 'chars': '{0} rakstzīmes',
      'exportAll': 'Visa piezīme ({0})', 'exportOnlyTab': 'Tikai cilne “{0}”', 'markdown': 'Markdown (.md)', 'plainText': 'Teksts (.txt)',
      'exported': 'Eksportēts: {0}', 'exportedImgs': ' (+{0} attēli)', 'exportFailed': 'Eksports neizdevās: {0}',
      'imgFolder': 'attēli', 'image1': 'Attēls', 'txtLabel': 'Teksta fails',
      'uncategorized': 'Bez kategorijas', 'categoryName': 'Kategorijas nosaukums:', 'renameCategory': 'Pārsaukt kategoriju',
      'deleteCategory': 'Dzēst kategoriju', 'deleteCategoryQ': 'Dzēst kategoriju?',
      'deleteCategoryBody': 'Kategorija “{0}” tiks dzēsta, piezīmes paliks (pārvietosies uz “Bez kategorijas”).',
      'moveUp': 'Pārvietot augšup', 'moveDown': 'Pārvietot lejup', 'dropHere': 'Ievelc kartiņu šeit',
      'justNow': 'tikko', 'minAgo': 'pirms {0} min', 'hAgo': 'pirms {0} h', 'yesterday': 'vakar', 'dAgo': 'pirms {0} d',
      'backups': 'Kopijas', 'backupsTitle': 'Rezerves kopijas (Dokumenti\\Note+\\backups)',
      'backupNow': 'Izveidot kopiju tagad', 'backupFolder': 'Atvērt kopiju mapi', 'backupDone': 'Rezerves kopija izveidota',
      'backupEmpty': 'Nav ko kopēt – piezīmju nav', 'restore': 'Atjaunot', 'restoreQ': 'Atjaunot no rezerves kopijas?',
      'restoreBody': 'Tiks atjaunots stāvoklis no {0} ({1}). Pašreizējās piezīmes vispirms tiks saglabātas kā atsevišķa kopija.',
      'restored': 'Atjaunots: {0}', 'restoreFailed': 'Neizdevās atjaunot: {0}',
      'emptyFoundBackup': 'Piezīmes nav atrastas', 'emptyFoundBackupBody': 'Atrasta rezerves kopija no {0} ({1}). Atjaunot to?',
      'about': 'Par programmu', 'aboutDesc': 'Neliela, ātra bezsaistes piezīmju programma projektu pierakstiem – Notepad++ sajūta un kartiņu pārskats.', 'author': 'Autors', 'sourceCode': 'Pirmkods', 'feedback': 'Atsauksmes', 'reportIssue': 'Ziņot par kļūdu / ideju', 'license': 'Licence',
      'import': 'Importēt', 'importTitle': 'Importēt .txt / .md failus kā jaunas piezīmes (vai ievelc tos logā)', 'importAsTab': 'Importēt .txt / .md kā cilni',
      'imported': n => n === 1 ? 'Importēts 1 fails' : `Importēti ${n} faili`, 'importFailed': 'Neizdevās importēt: {0}', 'importUnsupported': 'Var importēt tikai .txt un .md failus', 'dropFiles': 'Atlaid, lai importētu .txt / .md',
      'table': 'Tabula', 'rowAbove': 'Rinda virs', 'rowBelow': 'Rinda zem', 'colLeft': 'Kolonna pa kreisi', 'colRight': 'Kolonna pa labi',
      'fitWidth': 'Pielāgot lapas platumam', 'evenCols': 'Vienādi kolonnu platumi', 'resetHeights': 'Automātisks rindu augstums',
      'delRow': 'Dzēst rindu', 'delCol': 'Dzēst kolonnu', 'delTable': 'Dzēst tabulu',
      'clearSearch': 'Notīrīt (Esc – pārtraukt meklēšanu)',
      'updAvailable': 'Pieejama jauna versija', 'updTitle': 'Pieejama jauna Note+ versija', 'updBody': 'Jaunā versija: <b>{0}</b> (tev ir {1}).',
      'updInstall': 'Lejupielādēt un instalēt', 'updOpenPage': 'Atvērt lapu', 'updDownloading': 'Lejupielādē jauno versiju…', 'updFailed': 'Atjauninājumu pārbaude neizdevās: {0}',
      'upToDate': 'Tev ir jaunākā versija ({0})', 'updAuto': 'Automātiski pārbaudīt jaunas versijas', 'updCheckNow': 'Pārbaudīt tagad',
      'tabs': n => n % 10 === 1 && n % 100 !== 11 ? `${n} cilne` : `${n} cilnes`,
      'notes': n => n % 10 === 1 && n % 100 !== 11 ? `${n} piezīme` : `${n} piezīmes`
    },
    en: {
      'updNew': 'Note+ {0} is available', 'updNewText': 'You have version {0}.', 'updReady': 'Note+ {0} is ready', 'updReadyText': 'The new version is downloaded (you have {0}). Restart and Note+ updates itself – your notes stay.', 'updRestart': 'Restart now', 'updAfterClose': 'After closing', 'updWillInstall': 'The new version will be installed when you close Note+', 'updLater': 'Later', 'updNotes': "What's new",
      'imgDragHint': 'Drag or paste the image into a note', 'txtWarnQ': 'Formatting and images will not be included', 'txtWarnBody': 'A txt file can hold only text. To keep formatting and images, export as Markdown.', 'txtWarnOk': 'Export text', 'exportAsMd': 'Export as Markdown', 'txtWarnSave': 'Save text',
      'fileFmtSaveBody': 'Only the text will be saved to <b>{0}</b>. Formatting and images stay in this Note+ tab.', 'fileSavedText': 'Saved text only: {0}', 'fileFmtOnlyHere': 'Formatting and images exist only in this tab – closing it will lose them.', 'fileFmtCloseQ': 'Close {0}?', 'fileFmtClose': 'Close without them', 'fileMakePlain': 'Remove formatting and images', 'fileNoImages': 'This file can hold only text', 'fileNoFormatBig': 'The file is too large for formatting',
      'fileSaveKey': 'Save to file (Ctrl+S)', 'fileDirty': 'Not saved to file (Ctrl+S)', 'fileClean': 'Saved to file', 'fileSaved': 'Saved: {0}', 'fileDontSave': "Don't save", 'fileCloseQ': 'Save changes to {0}?', 'fileCloseBody': 'The changes are not in the file yet. The file itself stays on disk either way.',
      'fileConflictQ': 'Another program changed the file', 'fileConflictBody': '<b>{0}</b> on disk is no longer what was opened. Overwrite it with the text from Note+, or load the new content from disk (changes in Note+ will be lost)?', 'fileOverwrite': 'Overwrite', 'fileReload': 'Load from disk', 'fileReloaded': '{0}: latest content loaded from disk', 'fileChangedNote': '{0}: another program changed the file. Your changes are kept, you will be asked when saving.',
      'fileMissing': 'The file no longer exists', 'fileCreateBody': '{0}<br><br>The text is safe in Note+. Create the file again?', 'fileDenied': 'No access to this file or folder', 'fileReadonly': 'The file is read-only', 'fileBusy': 'Another program is using the file', 'fileType': 'Note+ does not edit this type of file', 'fileBinary': 'This is not a text file', 'fileBig': 'The file is larger than 5 MB', 'fileNotAllowed': 'Open this file again from WinXplorer', 'fileOpenFailed': '{0}: {1}', 'fileProblem': '{0}: {1}', 'fileSaveFailed': 'Could not save {0}', 'fileKept': 'The text is safe in Note+.',
      'fileEncodeQ': 'Change the file encoding?', 'fileEncodeBody': '<b>{0}</b> uses ANSI encoding (1257), which lacks some of the characters you typed. Save as UTF-8?', 'fileEncodeOk': 'Save as UTF-8', 'updDownload': 'Download',
      'syncDirTitle': 'How to transfer?', 'syncDirBoth': 'Both ways', 'syncDirBothSub': 'Phone entries to the PC, PC projects to the phone', 'syncDirToPc': 'Phone → PC', 'syncDirToPcSub': 'Only add to the PC; nothing changes on the phone', 'syncDirToPhone': 'PC → Phone', 'syncDirToPhoneSub': 'Only receive from the PC; unsent phone text stays', 'clearSent': 'Clear sync marks', 'syncSentMark': 'Sent to PC',
      'syncLanAsk': 'Allow Note+ to access the local network so the phone can reach the PC.', 'syncLanDenied': 'Without the “Local network access” permission the phone cannot reach the PC. Allow it in Settings → Apps → Note+ → Permissions.',
      'syncPhone': 'Sync with phone', 'syncScanHint': 'Open Note+ on your phone and tap the QR button. Both devices must be on the same Wi-Fi.', 'syncFirewall': 'If Windows asks about the firewall, allow private networks.', 'syncWaiting': 'Waiting for the phone…', 'syncPickOnPhone': 'Pick this number on the phone', 'syncConnected': 'Connected ✓', 'syncPrepPhone': 'The phone is preparing changes…', 'syncReviewTitle': 'Changes from the phone', 'syncNewItem': 'New from phone', 'syncAdded': n => `+${n} ${n === 1 ? 'line' : 'lines'}`, 'syncApproveSel': 'Approve selected', 'syncApproveAll': 'Approve all', 'syncRejectAll': 'Reject all', 'syncSentWait': 'Done – the phone is receiving data…', 'syncDone': 'Synced ✓', 'syncSummaryPc': (a, b) => `Added from phone: ${a}. New sent to phone: ${b}.`, 'syncSummaryPhone': (a, b) => `Sent to PC: ${a}. New received from PC: ${b}.`, 'syncEnded': 'Sync ended.', 'syncIdle': 'Sync stopped – nothing happened for 5 minutes.', 'syncWrong': 'Wrong number – session ended. Start again.', 'syncScan': 'Scan QR code', 'syncEnterCode': 'Enter code', 'syncPhoneHint': 'On the PC, press the sync button at the top of Note+ and scan the QR code. Both devices must be on the same Wi-Fi.', 'syncConnecting': 'Connecting…', 'syncPickTitle': 'Which number does the PC show?', 'syncNoConn': 'Could not connect to the PC. Check that both devices are on the same Wi-Fi and the Windows firewall allows Note+.', 'syncFirstTitle': 'First sync – choose what to copy', 'syncFromPc': 'From PC to phone', 'syncToPc': 'From phone to PC', 'syncFull': 'With content', 'syncShell': 'Empty', 'syncStart': 'Sync', 'syncWaitPc': 'Waiting for approval on the PC…', 'syncNothing': 'Nothing to sync.', 'syncPcDeleted': 'Deleted on PC', 'syncErr': 'Sync error: {0}', 'syncBadCode': 'Wrong code.', 'syncAgain': 'Try again', 'clearImport': 'Clear import marks', 'modeForPc': 'For PC',
      'search': 'Search', 'sync': 'Sync with PC', 'syncSoon': 'Sync is coming in the next version', 'menu': 'Menu', 'themeLight': 'Light theme', 'themeDark': 'Dark theme', 'website': 'Website',
      'updInstallFailed': 'Could not install the new version: {0}',
      'imgNext': 'Continue below the image', 'imgWrapLeft': 'Image left, text beside it', 'imgWrapRight': 'Image right, text beside it', 'imgWrapNone': 'Image on its own line', 'imgRemove': 'Remove image', 'imgCopyAll': 'Copy all images', 'imgCopySel': 'Copy selected', 'imgRemoveSel': 'Remove selected', 'imgCopy': 'Copy image', 'imgPick': 'Select', 'imgCopied': n => n === 1 ? 'Image copied' : `Images copied: ${n}`, 'imgRemoved': n => n === 1 ? 'Image removed' : `Images removed: ${n}`, 'undo': 'Undo', 'backAgain': 'Press back again to close', 'gStyle': 'Text style', 'gColor': 'Text and background color', 'gList': 'Lists', 'gCode': 'Code', 'gSize': 'Text size', 'colText': 'Text', 'colBack': 'Background', 'monoFont': 'Monospace font', 'imgOfRow': 'Line {0} – click to enlarge', 'imgToSide': 'Move to side strip', 'allImgsToSide': 'Move all images to side strip', 'copyWithImagesKey': 'Copy with images (Ctrl+Shift+C)',
      'copyTextOnly': 'Copy (text only)', 'copyWithImages': 'Copy with images', 'cut': 'Cut', 'copiedWithImages': n => n === 1 ? 'Copied with 1 image' : `Copied with ${n} images`, 'copyFailed': 'Could not copy: {0}',
      'modeNotes': 'Notes', 'modeProjects': 'Projects', 'modeTitle': 'Notes – a simple notebook with tabs; Projects – project cards',
      'back': 'Home (Alt+←)',
      'renameHint': 'Click to rename',
      'searchHome': 'Search notes…  (Ctrl+F)',
      'searchTab': 'Search in this tab…  (Ctrl+F)',
      'findPrev': 'Previous (Shift+Enter)',
      'findNext': 'Next (Enter)',
      'export': 'Export (.md / .txt)',
      'theme': 'Light / dark mode',
      'language': 'Language',
      'newNote': 'New project (Ctrl+N)',
      'minimize': 'Minimize', 'maximize': 'Maximize', 'close': 'Close',
      'sort': 'Sort', 'sortUpdated': 'by last change', 'sortTitle': 'by title', 'sortCreated': 'by creation',
      'view': 'View (also Ctrl + mouse wheel)',
      'viewList': 'List', 'viewSmall': 'Small cards', 'viewMedium': 'Medium cards', 'viewLarge': 'Large cards',
      'addCategory': 'Category', 'addCategoryTitle': 'New category (e.g. Work / Personal)',
      'blockStyle': 'Line style', 'text': 'Text', 'h1': 'Heading 1', 'h2': 'Heading 2', 'h3': 'Heading 3',
      'bold': 'Bold (Ctrl+B)', 'italic': 'Italic (Ctrl+I)', 'underline': 'Underline (Ctrl+U)', 'strike': 'Strikethrough (Ctrl+Shift+X)',
      'foreColor': 'Text color', 'backColor': 'Highlight (Ctrl+Shift+H)', 'clearFormat': 'Clear formatting',
      'ul': 'Bullets (at line start: “- ”)', 'ol': 'Numbered list (at line start: “1. ”)', 'ola': 'Lettered list (at line start: “a. ”)',
      'check': 'Checklist (at line start: “[] ”)', 'inlineCode': 'Inline code (Ctrl+E)',
      'codeBlock': 'Code block (Ctrl+Shift+K or “``` ”)', 'cmdBlock': 'Command block (Ctrl+Shift+M or “$$ ”)',
      'image': 'Insert image (or paste / drop)', 'hr': 'Divider line',
      'zoom': 'Text size (Ctrl + mouse wheel, Ctrl+0 to reset)', 'font': 'Body font: regular / monospace',
      'newTab': 'New tab (Ctrl+T)', 'cancel': 'Cancel', 'ok': 'OK',
      'noColor': 'No color', 'otherColor': 'Other color',
      'copy': 'Copy', 'copyBlock': 'Copy this text block', 'copiedAgo': 'Copied {0}', 'copiedToast': 'Copied',
      'zoomToast': 'Text size: {0}%',
      'newNoteCard': 'New project', 'emptyNote': 'Empty – click to start writing', 'actions': 'Actions',
      'noResults': 'Nothing found for “{0}”', 'untitled': 'Untitled',
      'created': 'Created {0}', 'updated': 'Changed {0}', 'unsaved': 'Not saved',
      'open': 'Open', 'rename': 'Rename', 'changeLogo': 'Change logo…', 'removeLogo': 'Remove logo',
      'exportMd': 'Export .md', 'exportTxt': 'Export .txt', 'duplicate': 'Duplicate', 'dataFolder': 'Data folder',
      'delete': 'Delete', 'moveTo': 'Move to', 'dataHere': 'Data is stored here',
      'newNoteTitle': 'New project', 'newNotePrompt': 'Project name:', 'newProject': 'New project', 'selectAll': 'Select all', 'paste': 'Paste', 'copyPlain': 'Copy', 'create': 'Create',
      'renameNote': 'Rename note', 'save': 'Save', 'copySuffix': ' (copy)',
      'deleteNote': 'Delete note?', 'deleteNoteBody': '“{0}” will be moved to the trash (<b>_trash</b> folder in the data folder).',
      'inboxAdded': 'Added from Brauzer: {0}', 'defaultTab': 'Notes', 'tabN': 'Tab {0}', 'tabRenameHint': 'Double-click to rename',
      'closeTab': 'Close (delete) tab', 'duplicateTab': 'Duplicate tab', 'exportTabMd': 'Export tab .md',
      'exportTabTxt': 'Export tab .txt', 'deleteTab': 'Delete tab', 'deleteTabQ': 'Delete tab?',
      'deleteTabBody': 'Tab “{0}” and its content will be deleted.', 'clearCopied': 'Clear copy marks',
      'saving': 'Saving…', 'saved': 'Saved', 'saveFailed': 'Could not save: {0}', 'loadFailed': 'Could not load: {0}',
      'line': 'Line {0} / {1}', 'words': '{0} words', 'chars': '{0} characters',
      'exportAll': 'Whole note ({0})', 'exportOnlyTab': 'Only tab “{0}”', 'markdown': 'Markdown (.md)', 'plainText': 'Text (.txt)',
      'exported': 'Exported: {0}', 'exportedImgs': ' (+{0} images)', 'exportFailed': 'Export failed: {0}',
      'imgFolder': 'images', 'image1': 'Image', 'txtLabel': 'Text file',
      'uncategorized': 'Uncategorized', 'categoryName': 'Category name:', 'renameCategory': 'Rename category',
      'deleteCategory': 'Delete category', 'deleteCategoryQ': 'Delete category?',
      'deleteCategoryBody': 'Category “{0}” will be deleted; its notes stay (moved to “Uncategorized”).',
      'moveUp': 'Move up', 'moveDown': 'Move down', 'dropHere': 'Drop a card here',
      'justNow': 'just now', 'minAgo': '{0} min ago', 'hAgo': '{0} h ago', 'yesterday': 'yesterday', 'dAgo': '{0} d ago',
      'backups': 'Backups', 'backupsTitle': 'Backups (Documents\\Note+\\backups)',
      'backupNow': 'Back up now', 'backupFolder': 'Open backup folder', 'backupDone': 'Backup created',
      'backupEmpty': 'Nothing to back up – no notes', 'restore': 'Restore', 'restoreQ': 'Restore from backup?',
      'restoreBody': 'The state from {0} ({1}) will be restored. Your current notes are saved as a separate backup first.',
      'restored': 'Restored: {0}', 'restoreFailed': 'Could not restore: {0}',
      'emptyFoundBackup': 'No notes found', 'emptyFoundBackupBody': 'A backup from {0} ({1}) was found. Restore it?',
      'about': 'About', 'aboutDesc': 'A small, fast, offline notebook for project notes – the feel of Notepad++ with a card dashboard.', 'author': 'Author', 'sourceCode': 'Source code', 'feedback': 'Feedback', 'reportIssue': 'Report a bug / idea', 'license': 'License',
      'import': 'Import', 'importTitle': 'Import .txt / .md files as new notes (or drop them on the window)', 'importAsTab': 'Import .txt / .md as a tab',
      'imported': n => n === 1 ? '1 file imported' : `${n} files imported`, 'importFailed': 'Import failed: {0}', 'importUnsupported': 'Only .txt and .md files can be imported', 'dropFiles': 'Drop to import .txt / .md',
      'table': 'Table', 'rowAbove': 'Row above', 'rowBelow': 'Row below', 'colLeft': 'Column left', 'colRight': 'Column right',
      'fitWidth': 'Fit to page width', 'evenCols': 'Equal column widths', 'resetHeights': 'Auto row height',
      'delRow': 'Delete row', 'delCol': 'Delete column', 'delTable': 'Delete table',
      'clearSearch': 'Clear (Esc – stop searching)',
      'updAvailable': 'New version available', 'updTitle': 'A new Note+ version is available', 'updBody': 'New version: <b>{0}</b> (you have {1}).',
      'updInstall': 'Download and install', 'updOpenPage': 'Open page', 'updDownloading': 'Downloading the new version…', 'updFailed': 'Update check failed: {0}',
      'upToDate': 'You have the latest version ({0})', 'updAuto': 'Check for new versions automatically', 'updCheckNow': 'Check now',
      'tabs': n => n === 1 ? '1 tab' : `${n} tabs`,
      'notes': n => n === 1 ? '1 note' : `${n} notes`
    },
    ru: {
      'updNew': 'Доступна Note+ {0}', 'updNewText': 'У вас версия {0}.', 'updReady': 'Note+ {0} готова', 'updReadyText': 'Новая версия загружена (у вас {0}). Перезапустите, и Note+ обновится сама – заметки останутся.', 'updRestart': 'Перезапустить', 'updAfterClose': 'При закрытии', 'updWillInstall': 'Новая версия установится, когда вы закроете Note+', 'updLater': 'Позже', 'updNotes': 'Что нового',
      'imgDragHint': 'Перетащите или вставьте изображение в заметку', 'txtWarnQ': 'Оформление и изображения не будут включены', 'txtWarnBody': 'В файле txt может быть только текст. Чтобы сохранить оформление и изображения, экспортируйте в Markdown.', 'txtWarnOk': 'Экспортировать текст', 'exportAsMd': 'Экспорт в Markdown', 'txtWarnSave': 'Сохранить текст',
      'fileFmtSaveBody': 'В файл <b>{0}</b> будет сохранён только текст. Оформление и изображения останутся в этой вкладке Note+.', 'fileSavedText': 'Сохранён только текст: {0}', 'fileFmtOnlyHere': 'Оформление и изображения есть только в этой вкладке – при закрытии они пропадут.', 'fileFmtCloseQ': 'Закрыть {0}?', 'fileFmtClose': 'Закрыть без них', 'fileMakePlain': 'Убрать оформление и изображения', 'fileNoImages': 'В этом файле может быть только текст', 'fileNoFormatBig': 'Файл слишком большой для оформления',
      'fileSaveKey': 'Сохранить в файл (Ctrl+S)', 'fileDirty': 'Не сохранено в файл (Ctrl+S)', 'fileClean': 'Сохранено в файл', 'fileSaved': 'Сохранено: {0}', 'fileDontSave': 'Не сохранять', 'fileCloseQ': 'Сохранить изменения в {0}?', 'fileCloseBody': 'Изменения ещё не записаны в файл. Сам файл в любом случае останется на диске.',
      'fileConflictQ': 'Файл изменён другой программой', 'fileConflictBody': '<b>{0}</b> на диске уже не такой, каким был открыт. Перезаписать его текстом из Note+ или загрузить новое содержимое с диска (изменения в Note+ пропадут)?', 'fileOverwrite': 'Перезаписать', 'fileReload': 'Загрузить с диска', 'fileReloaded': '{0}: загружено новое содержимое с диска', 'fileChangedNote': '{0}: файл изменён другой программой. Ваши изменения сохранены, при записи будет вопрос.',
      'fileMissing': 'Файл больше не существует', 'fileCreateBody': '{0}<br><br>Текст сохранён в Note+. Создать файл заново?', 'fileDenied': 'Нет доступа к этому файлу или папке', 'fileReadonly': 'Файл только для чтения', 'fileBusy': 'Файл используется другой программой', 'fileType': 'Note+ не редактирует файлы этого типа', 'fileBinary': 'Это не текстовый файл', 'fileBig': 'Файл больше 5 МБ', 'fileNotAllowed': 'Откройте этот файл ещё раз из WinXplorer', 'fileOpenFailed': '{0}: {1}', 'fileProblem': '{0}: {1}', 'fileSaveFailed': 'Не удалось сохранить {0}', 'fileKept': 'Текст сохранён в Note+.',
      'fileEncodeQ': 'Изменить кодировку файла?', 'fileEncodeBody': '<b>{0}</b> в кодировке ANSI (1257), где нет некоторых введённых символов. Сохранить как UTF-8?', 'fileEncodeOk': 'Сохранить как UTF-8', 'updDownload': 'Скачать',
      'syncDirTitle': 'Как перенести данные?', 'syncDirBoth': 'В обе стороны', 'syncDirBothSub': 'Записи телефона на ПК, проекты ПК на телефон', 'syncDirToPc': 'Телефон → ПК', 'syncDirToPcSub': 'Только добавить на ПК; на телефоне ничего не меняется', 'syncDirToPhone': 'ПК → Телефон', 'syncDirToPhoneSub': 'Только получить с ПК; неотправленное на телефоне остаётся', 'clearSent': 'Убрать отметки синхронизации', 'syncSentMark': 'Перенесено на ПК',
      'syncLanAsk': 'Разрешите Note+ доступ к локальной сети, чтобы телефон мог связаться с ПК.', 'syncLanDenied': 'Без разрешения «Доступ к локальной сети» телефон не может связаться с ПК. Разрешите его в Настройки → Приложения → Note+ → Разрешения.',
      'syncPhone': 'Синхронизация с телефоном', 'syncScanHint': 'Откройте Note+ на телефоне и нажмите кнопку QR. Оба устройства должны быть в одной сети Wi-Fi.', 'syncFirewall': 'Если Windows спросит про брандмауэр – разрешите частные сети.', 'syncWaiting': 'Ожидание телефона…', 'syncPickOnPhone': 'Выберите это число на телефоне', 'syncConnected': 'Подключено ✓', 'syncPrepPhone': 'Телефон готовит изменения…', 'syncReviewTitle': 'Изменения с телефона', 'syncNewItem': 'Новое с телефона', 'syncAdded': n => `+${n} строк`, 'syncApproveSel': 'Принять выбранные', 'syncApproveAll': 'Принять все', 'syncRejectAll': 'Отклонить все', 'syncSentWait': 'Готово – телефон получает данные…', 'syncDone': 'Синхронизировано ✓', 'syncSummaryPc': (a, b) => `Добавлено с телефона: ${a}. Новых отправлено на телефон: ${b}.`, 'syncSummaryPhone': (a, b) => `Отправлено на ПК: ${a}. Новых получено с ПК: ${b}.`, 'syncEnded': 'Синхронизация завершена.', 'syncIdle': 'Синхронизация остановлена – 5 минут без действий.', 'syncWrong': 'Неверное число – сеанс завершён. Начните заново.', 'syncScan': 'Сканировать QR-код', 'syncEnterCode': 'Ввести код', 'syncPhoneHint': 'На ПК нажмите кнопку синхронизации вверху Note+ и отсканируйте QR-код. Оба устройства должны быть в одной сети Wi-Fi.', 'syncConnecting': 'Подключение…', 'syncPickTitle': 'Какое число показывает ПК?', 'syncNoConn': 'Не удалось подключиться к ПК. Проверьте, что оба устройства в одной сети Wi-Fi и брандмауэр Windows разрешает Note+.', 'syncFirstTitle': 'Первая синхронизация – выберите, что копировать', 'syncFromPc': 'С ПК на телефон', 'syncToPc': 'С телефона на ПК', 'syncFull': 'С содержимым', 'syncShell': 'Пустой', 'syncStart': 'Синхронизировать', 'syncWaitPc': 'Ожидание подтверждения на ПК…', 'syncNothing': 'Нечего синхронизировать.', 'syncPcDeleted': 'Удалено на ПК', 'syncErr': 'Ошибка синхронизации: {0}', 'syncBadCode': 'Неверный код.', 'syncAgain': 'Попробовать снова', 'clearImport': 'Убрать отметки импорта', 'modeForPc': 'Для ПК',
      'search': 'Поиск', 'sync': 'Синхронизация с ПК', 'syncSoon': 'Синхронизация появится в следующей версии', 'menu': 'Меню', 'themeLight': 'Светлая тема', 'themeDark': 'Тёмная тема', 'website': 'Сайт',
      'updInstallFailed': 'Не удалось установить новую версию: {0}',
      'imgNext': 'Продолжить под изображением', 'imgWrapLeft': 'Изображение слева, текст рядом', 'imgWrapRight': 'Изображение справа, текст рядом', 'imgWrapNone': 'Изображение на всю строку', 'imgRemove': 'Убрать изображение', 'imgCopyAll': 'Копировать все изображения', 'imgCopySel': 'Копировать выбранные', 'imgRemoveSel': 'Убрать выбранные', 'imgCopy': 'Копировать изображение', 'imgPick': 'Выбрать', 'imgCopied': n => n === 1 ? 'Изображение скопировано' : `Скопировано изображений: ${n}`, 'imgRemoved': n => n === 1 ? 'Изображение убрано' : `Убрано изображений: ${n}`, 'undo': 'Отменить', 'backAgain': 'Нажмите ещё раз, чтобы закрыть', 'gStyle': 'Стиль текста', 'gColor': 'Цвет текста и фона', 'gList': 'Списки', 'gCode': 'Код', 'gSize': 'Размер текста', 'colText': 'Текст', 'colBack': 'Фон', 'monoFont': 'Моноширинный шрифт', 'imgOfRow': 'Строка {0} – щелчок: увеличить', 'imgToSide': 'Перенести на боковую полосу', 'allImgsToSide': 'Все изображения на боковую полосу', 'copyWithImagesKey': 'Копировать с изображениями (Ctrl+Shift+C)',
      'copyTextOnly': 'Копировать (только текст)', 'copyWithImages': 'Копировать с изображениями', 'cut': 'Вырезать', 'copiedWithImages': n => `Скопировано с изображениями: ${n}`, 'copyFailed': 'Не удалось скопировать: {0}',
      'modeNotes': 'Заметки', 'modeProjects': 'Проекты', 'modeTitle': 'Заметки – простой блокнот с вкладками; Проекты – карточки проектов',
      'back': 'На главную (Alt+←)',
      'renameHint': 'Нажмите, чтобы переименовать',
      'searchHome': 'Поиск по заметкам…  (Ctrl+F)',
      'searchTab': 'Поиск во вкладке…  (Ctrl+F)',
      'findPrev': 'Предыдущее (Shift+Enter)',
      'findNext': 'Следующее (Enter)',
      'export': 'Экспорт (.md / .txt)',
      'theme': 'Светлая / тёмная тема',
      'language': 'Язык',
      'newNote': 'Новый проект (Ctrl+N)',
      'minimize': 'Свернуть', 'maximize': 'Развернуть', 'close': 'Закрыть',
      'sort': 'Сортировка', 'sortUpdated': 'по изменению', 'sortTitle': 'по названию', 'sortCreated': 'по созданию',
      'view': 'Вид (также Ctrl + колесо мыши)',
      'viewList': 'Список', 'viewSmall': 'Маленькие карточки', 'viewMedium': 'Средние карточки', 'viewLarge': 'Большие карточки',
      'addCategory': 'Категория', 'addCategoryTitle': 'Новая категория (напр. Работа / Личное)',
      'blockStyle': 'Стиль строки', 'text': 'Текст', 'h1': 'Заголовок 1', 'h2': 'Заголовок 2', 'h3': 'Заголовок 3',
      'bold': 'Жирный (Ctrl+B)', 'italic': 'Курсив (Ctrl+I)', 'underline': 'Подчёркнутый (Ctrl+U)', 'strike': 'Зачёркнутый (Ctrl+Shift+X)',
      'foreColor': 'Цвет текста', 'backColor': 'Выделить цветом (Ctrl+Shift+H)', 'clearFormat': 'Очистить форматирование',
      'ul': 'Маркеры (в начале строки: “- ”)', 'ol': 'Нумерованный список (в начале строки: “1. ”)', 'ola': 'Список с буквами (в начале строки: “a. ”)',
      'check': 'Список задач (в начале строки: “[] ”)', 'inlineCode': 'Код в строке (Ctrl+E)',
      'codeBlock': 'Блок кода (Ctrl+Shift+K или “``` ”)', 'cmdBlock': 'Блок команды (Ctrl+Shift+M или “$$ ”)',
      'image': 'Вставить изображение (или вставьте / перетащите)', 'hr': 'Разделитель',
      'zoom': 'Размер текста (Ctrl + колесо мыши, Ctrl+0 – сброс)', 'font': 'Шрифт текста: обычный / моноширинный',
      'newTab': 'Новая вкладка (Ctrl+T)', 'cancel': 'Отмена', 'ok': 'OK',
      'noColor': 'Без цвета', 'otherColor': 'Другой цвет',
      'copy': 'Копировать', 'copyBlock': 'Копировать этот блок текста', 'copiedAgo': 'Скопировано {0}', 'copiedToast': 'Скопировано',
      'zoomToast': 'Размер текста: {0}%',
      'newNoteCard': 'Новый проект', 'emptyNote': 'Пусто – нажмите, чтобы начать писать', 'actions': 'Действия',
      'noResults': 'Ничего не найдено по запросу “{0}”', 'untitled': 'Без названия',
      'created': 'Создано {0}', 'updated': 'Изменено {0}', 'unsaved': 'Не сохранено',
      'open': 'Открыть', 'rename': 'Переименовать', 'changeLogo': 'Сменить логотип…', 'removeLogo': 'Убрать логотип',
      'exportMd': 'Экспорт .md', 'exportTxt': 'Экспорт .txt', 'duplicate': 'Дублировать', 'dataFolder': 'Папка данных',
      'delete': 'Удалить', 'moveTo': 'Переместить в', 'dataHere': 'Данные хранятся здесь',
      'newNoteTitle': 'Новый проект', 'newNotePrompt': 'Название проекта:', 'newProject': 'Новый проект', 'selectAll': 'Выделить всё', 'paste': 'Вставить', 'copyPlain': 'Копировать', 'create': 'Создать',
      'renameNote': 'Переименовать заметку', 'save': 'Сохранить', 'copySuffix': ' (копия)',
      'deleteNote': 'Удалить заметку?', 'deleteNoteBody': '“{0}” будет перемещена в корзину (папка <b>_trash</b> в папке данных).',
      'inboxAdded': 'Добавлено из Brauzer: {0}', 'defaultTab': 'Заметки', 'tabN': 'Вкладка {0}', 'tabRenameHint': 'Двойной щелчок – переименовать',
      'closeTab': 'Закрыть (удалить) вкладку', 'duplicateTab': 'Дублировать вкладку', 'exportTabMd': 'Экспорт вкладки .md',
      'exportTabTxt': 'Экспорт вкладки .txt', 'deleteTab': 'Удалить вкладку', 'deleteTabQ': 'Удалить вкладку?',
      'deleteTabBody': 'Вкладка “{0}” и её содержимое будут удалены.', 'clearCopied': 'Убрать отметки копирования',
      'saving': 'Сохранение…', 'saved': 'Сохранено', 'saveFailed': 'Не удалось сохранить: {0}', 'loadFailed': 'Не удалось загрузить: {0}',
      'line': 'Строка {0} / {1}', 'words': 'слов: {0}', 'chars': 'символов: {0}',
      'exportAll': 'Вся заметка ({0})', 'exportOnlyTab': 'Только вкладка “{0}”', 'markdown': 'Markdown (.md)', 'plainText': 'Текст (.txt)',
      'exported': 'Экспортировано: {0}', 'exportedImgs': ' (+{0} изобр.)', 'exportFailed': 'Ошибка экспорта: {0}',
      'imgFolder': 'images', 'image1': 'Изображение', 'txtLabel': 'Текстовый файл',
      'uncategorized': 'Без категории', 'categoryName': 'Название категории:', 'renameCategory': 'Переименовать категорию',
      'deleteCategory': 'Удалить категорию', 'deleteCategoryQ': 'Удалить категорию?',
      'deleteCategoryBody': 'Категория “{0}” будет удалена, заметки останутся (перейдут в “Без категории”).',
      'moveUp': 'Переместить вверх', 'moveDown': 'Переместить вниз', 'dropHere': 'Перетащите карточку сюда',
      'justNow': 'только что', 'minAgo': '{0} мин назад', 'hAgo': '{0} ч назад', 'yesterday': 'вчера', 'dAgo': '{0} дн. назад',
      'backups': 'Копии', 'backupsTitle': 'Резервные копии (Документы\\Note+\\backups)',
      'backupNow': 'Создать копию сейчас', 'backupFolder': 'Открыть папку копий', 'backupDone': 'Резервная копия создана',
      'backupEmpty': 'Нечего копировать – заметок нет', 'restore': 'Восстановить', 'restoreQ': 'Восстановить из копии?',
      'restoreBody': 'Будет восстановлено состояние от {0} ({1}). Текущие заметки сначала сохранятся отдельной копией.',
      'restored': 'Восстановлено: {0}', 'restoreFailed': 'Не удалось восстановить: {0}',
      'emptyFoundBackup': 'Заметки не найдены', 'emptyFoundBackupBody': 'Найдена резервная копия от {0} ({1}). Восстановить?',
      'about': 'О программе', 'aboutDesc': 'Небольшой быстрый офлайн-блокнот для заметок по проектам – ощущение Notepad++ и обзор карточками.', 'author': 'Автор', 'sourceCode': 'Исходный код', 'feedback': 'Отзывы', 'reportIssue': 'Сообщить об ошибке / идее', 'license': 'Лицензия',
      'import': 'Импорт', 'importTitle': 'Импортировать файлы .txt / .md как новые заметки (или перетащите их в окно)', 'importAsTab': 'Импортировать .txt / .md как вкладку',
      'imported': n => `Импортировано файлов: ${n}`, 'importFailed': 'Ошибка импорта: {0}', 'importUnsupported': 'Можно импортировать только файлы .txt и .md', 'dropFiles': 'Отпустите, чтобы импортировать .txt / .md',
      'table': 'Таблица', 'rowAbove': 'Строка выше', 'rowBelow': 'Строка ниже', 'colLeft': 'Столбец слева', 'colRight': 'Столбец справа',
      'fitWidth': 'По ширине страницы', 'evenCols': 'Одинаковая ширина столбцов', 'resetHeights': 'Автовысота строк',
      'delRow': 'Удалить строку', 'delCol': 'Удалить столбец', 'delTable': 'Удалить таблицу',
      'clearSearch': 'Очистить (Esc – остановить поиск)',
      'updAvailable': 'Доступна новая версия', 'updTitle': 'Доступна новая версия Note+', 'updBody': 'Новая версия: <b>{0}</b> (у вас {1}).',
      'updInstall': 'Скачать и установить', 'updOpenPage': 'Открыть страницу', 'updDownloading': 'Загрузка новой версии…', 'updFailed': 'Не удалось проверить обновления: {0}',
      'upToDate': 'У вас последняя версия ({0})', 'updAuto': 'Автоматически проверять новые версии', 'updCheckNow': 'Проверить сейчас',
      'tabs': n => `${n} ${ruPlural(n, 'вкладка', 'вкладки', 'вкладок')}`,
      'notes': n => `${n} ${ruPlural(n, 'заметка', 'заметки', 'заметок')}`
    }
  };
  function ruPlural(n, one, few, many) {
    const a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return one;
    if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return few;
    return many;
  }

  function detect() {
    let saved = null;
    try { saved = localStorage.getItem('np_lang'); } catch (e) { }
    if (saved && LANGS[saved]) return saved;
    const sys = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    const code = sys.slice(0, 2).toLowerCase();
    return LANGS[code] ? code : 'en';
  }
  let lang = detect();

  function t(key, ...args) {
    const v = (D[lang] && D[lang][key]) ?? D.en[key] ?? key;
    if (typeof v === 'function') return v(...args);
    return v.replace(/\{(\d)\}/g, (_, i) => args[+i] ?? '');
  }

  function setLang(l) {
    if (!LANGS[l]) return;
    lang = l;
    try { localStorage.setItem('np_lang', l); } catch (e) { }
    apply();
  }

  /** Statiskie teksti: data-i18n (teksts), data-i18n-title, data-i18n-ph */
  function apply(root = document) {
    document.documentElement.lang = lang;
    root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
    root.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  }

  function ago(ts) {
    if (!ts) return '';
    const s = (Date.now() - ts) / 1000;
    if (s < 60) return t('justNow');
    if (s < 3600) return t('minAgo', Math.floor(s / 60));
    if (s < 86400) return t('hAgo', Math.floor(s / 3600));
    if (s < 172800) return t('yesterday');
    if (s < 7 * 86400) return t('dAgo', Math.floor(s / 86400));
    return date(ts);
  }
  /** Īsi: šodien – “pirms 5 min / 3 h”, citādi – datums */
  function short(ts) {
    if (!ts) return '';
    const d = new Date(ts), now = new Date();
    if (d.toDateString() === now.toDateString()) return ago(ts);
    return date(ts);
  }
  function date(ts) {
    return new Date(ts).toLocaleDateString(LANGS[lang].locale, { day: '2-digit', month: '2-digit', year: 'numeric' });
  }
  function full(ts) {
    return new Date(ts).toLocaleString(LANGS[lang].locale, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  return { t, setLang, apply, ago, short, date, full, LANGS, get lang() { return lang; } };
})();
const t = I18n.t;
