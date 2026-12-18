import { Language } from "./translation.service";

const ruPluralRules = new Intl.PluralRules("ru");

/**
 * Picks the Russian plural form for `count` (1 файл, 2 файла, 5 файлов; 21 → one, 11–14 → many).
 * Fractions (`other`) take the genitive singular, the same as `few`.
 */
const pluralizeRu = (
  count: number,
  forms: { one: string; few: string; many: string },
): string => {
  const category = ruPluralRules.select(count);
  return category === "one"
    ? forms.one
    : category === "many"
      ? forms.many
      : forms.few;
};

export const translationsMap = {
  close: {
    description: "Used for closing",
    components: [
      "Accordion",
      "CloseButton",
      "Collapse",
      "Notification",
      "FileUpload",
      "Dropdown",
      "Tooltip",
      "HeaderRole",
      "Sheet",
    ],
    et: "Sulge",
    en: "Close",
    ru: "Закрыть",
  },
  open: {
    description: "Used for opening",
    components: ["Accordion", "Collapse", "TableOfContents"],
    et: "Ava",
    en: "Open",
    ru: "Открыть",
  },
  "rating.raters": {
    description:
      'Suffix in the read-only Rating summary showing how many people rated, e.g. "271 hindajat"',
    components: ["Rating"],
    et: (count: number) => `${count} ${count === 1 ? "hindaja" : "hindajat"}`,
    en: (count: number) => `${count} ${count === 1 ? "rating" : "ratings"}`,
    ru: (count: number) =>
      pluralizeRu(count, {
        one: `${count} оценка`,
        few: `${count} оценки`,
        many: `${count} оценок`,
      }),
  },
  remove: {
    description: "Used for removing",
    components: ["FileUpload", "Tag"],
    et: "Eemalda",
    en: "Remove",
    ru: "Удалить",
  },
  loading: {
    description: "Announces a loading state to assistive technology",
    components: ["Tag", "Spinner"],
    et: "Laadimine",
    en: "Loading",
    ru: "Загрузка",
  },
  cancel: {
    description: "For canceling an action",
    components: ["TableFilter"],
    et: "Tühista",
    en: "Cancel",
    ru: "Отмена",
  },
  clear: {
    description: "For clearing a value",
    components: ["TableFilter", "TextField", "Select"],
    et: "Tühjenda",
    en: "Clear",
    ru: "Очистить",
  },
  search: {
    description: "For searching",
    components: ["TableFilter", "Search"],
    et: "Otsi",
    en: "Search",
    ru: "Поиск",
  },
  "search.no-results": {
    description: "Shown in the search suggestions panel when nothing matched",
    components: ["Search"],
    et: "Tulemusi ei leitud",
    en: "No results found",
    ru: "Результаты не найдены",
  },
  "search.loading": {
    description: "Shown in the search suggestions panel while results load",
    components: ["Search"],
    et: "Otsin...",
    en: "Searching...",
    ru: "Поиск...",
  },
  "search.results-count": {
    description:
      "Announced politely to screen readers when the number of Search suggestions changes",
    components: ["Search"],
    et: (count: number) => `${count} ${count === 1 ? "vaste" : "vastet"}`,
    en: (count: number) => `${count} ${count === 1 ? "result" : "results"}`,
    ru: (count: number) => `Совпадений: ${count}`,
  },
  breadcrumbs: {
    description: "Breadcrumbs navigation label",
    components: ["Breadcrumbs"],
    et: "Jäljerida",
    en: "Breadcrumbs",
    ru: "Навигационная цепочка",
  },
  "breadcrumbs.show-more": {
    description:
      "Label for the collapsed-crumbs ellipsis button in breadcrumbs",
    components: ["Breadcrumbs"],
    et: "Näita rohkem",
    en: "Show more",
    ru: "Показать больше",
  },
  more: {
    components: ["Tabs"],
    et: "Veel",
    en: "More",
    ru: "Более",
  },
  "anchor.new-tab": {
    description: "Label for when anchor opens in new tab",
    components: ["Anchor"],
    et: "Avaneb uuel vahelehel",
    en: "Opens in new tab",
    ru: "Открывается в новой вкладке",
  },
  "header.toggle": {
    description: "Label for header toggle on mobile",
    components: ["Header"],
    et: (isOpen: boolean) => (isOpen ? "Sulge menüü" : "Ava menüü"),
    en: (isOpen: boolean) => (isOpen ? "Close menu" : "Open menu"),
    ru: (isOpen: boolean) => (isOpen ? "Закрыть меню" : "Открыть меню"),
  },
  "header.settings": {
    description: "Label for HeaderSettings Button",
    components: ["HeaderSettings"],
    et: "Seaded",
    en: "Settings",
    ru: "Настройки",
  },
  "header.select-lang": {
    description: "Label for HeaderLanguage label and Modal Heading",
    components: ["HeaderLanguage"],
    et: "Keel",
    en: "Language",
    ru: "Язык",
  },
  "header.role-label": {
    description: "Label for Role selection",
    components: ["HeaderRole"],
    et: "Mina esindan:",
    en: "I represent:",
    ru: "я представляю:",
  },
  "header.role-switch": {
    description: "Label for role switch button",
    components: ["HeaderRole"],
    et: "Roll",
    en: "Role",
    ru: "Роль",
  },
  "header.role-search": {
    description: "Label for Role search input",
    components: ["HeaderRole"],
    et: "Otsi isikut",
    en: "Search representative",
    ru: "Найти представителя",
  },
  "header.role-search.organization": {
    description: "Label for Role search input when searching for organizations",
    components: ["HeaderRole"],
    et: "Otsi asutust",
    en: "Search organization",
    ru: "Найти организацию",
  },
  "header.role-no-representatives": {
    description: "Text shown when representative search yields no results",
    components: ["HeaderRole"],
    et: "Esindatavaid ei leitud",
    en: "No representatives found",
    ru: "Представители не найдены",
  },
  "header.login": {
    description: "Label for login button",
    components: ["HeaderLogin"],
    et: "Sisene portaali",
    en: "Log in",
    ru: "Зайти на портал",
  },
  "header.login.mobile": {
    description: "Label for login button in mobile view",
    components: ["HeaderLogin"],
    et: "Sisene",
    en: "Log in",
    ru: "Войти",
  },
  "header.logout": {
    description: "Label for logout button",
    components: ["HeaderLogout"],
    et: "Logi välja",
    en: "Log out",
    ru: "Выйти",
  },
  "header.logout.mobile": {
    description: "Label for logout button (small)",
    components: ["HeaderLogout"],
    et: "Välju",
    en: "Log out",
    ru: "Выйти",
  },
  "header.logo": {
    description: "Alt Label for logo",
    components: ["Header"],
    et: "Logo",
    en: "Logo",
    ru: "Логотип",
  },
  "header.profile": {
    description: "Label for profile button",
    components: ["HeaderProfile"],
    et: "Minu profiil",
    en: "My profile",
    ru: "Мой профиль",
  },
  "header.profile.mobile": {
    description: "Label for profile button on mobile",
    components: ["HeaderProfile"],
    et: "Profiil",
    en: "Profile",
    ru: "Профиль",
  },
  "header.search": {
    description: "Label for search button",
    components: ["HeaderSearch"],
    et: "Otsing",
    en: "Search",
    ru: "Поиск",
  },
  "skip-links.main-content": {
    description:
      "Default label for the skip link that moves focus to the main content",
    components: ["SkipLinks"],
    et: "Liigu edasi põhisisu juurde",
    en: "Skip to main content",
    ru: "Перейти к основному содержанию",
  },
  "file-upload.add": {
    description: "Label for add file button",
    components: ["FileUpload"],
    et: "Lisa manus",
    en: "Add attachment",
    ru: "Загрузить файл",
  },
  "file-upload.accept": {
    description: "Default label for file extensions",
    components: ["FileUpload"],
    et: "Lubatud faililaiendid:",
    en: "Allowed file extensions:",
    ru: "Разрешённые расширения файлов:",
  },
  "file-upload.max-size": {
    description: "Default label for file size restriction",
    components: ["FileUpload"],
    et: "Maksimaalne suurus:",
    en: "Maximum size:",
    ru: "Максимальный размер:",
  },
  "file-upload.size-rejected": {
    description: "Error label for rejected size",
    components: ["FileUpload"],
    et: (files: string, count: string) =>
      count === "1"
        ? `Fail ${files} on liiga suur`
        : `Failid ${files} on liiga suured`,
    en: (files: string, count: string) =>
      count === "1"
        ? `File ${files} is too large`
        : `Files ${files} are too large`,
    ru: (files: string, count: string) =>
      count === "1"
        ? `Файл ${files} слишком велик`
        : `Файлы ${files} слишком велики`,
  },
  "file-upload.size-rejected-extended": {
    description: "Error label for rejected size",
    components: ["FileUpload"],
    et: (files: string, maxSize: string) =>
      `Fail ${files} on liiga suur. Maksimaalne suurus: ${maxSize}`,
    en: (files: string, maxSize: string) =>
      `File ${files} is too large. Maximum size: ${maxSize}`,
    ru: (files: string, maxSize: string) =>
      `Файл ${files} слишком велик. Максимальный размер: ${maxSize}`,
  },
  "file-upload.drag-and-drop": {
    description: "Text shown when dragging files over the dropzone",
    components: ["FileUpload"],
    et: "Fail(id) tuvastatud, lohista üleslaadimiseks",
    en: "File detected, drop to upload",
    ru: "Файл обнаружен, отпустите для загрузки",
  },
  "file-upload.extension-rejected": {
    description: "Error label for rejected extension",
    components: ["FileUpload"],
    et: (files: string, count: string) =>
      count === "1"
        ? `Fail ${files} on vale laiendiga`
        : `Failid ${files} on vale laiendiga`,
    en: (files: string, count: string) =>
      count === "1"
        ? `File ${files} has the wrong extension`
        : `Files ${files} have the wrong extension`,
    ru: (files: string, count: string) =>
      count === "1"
        ? `Файл ${files} имеет неправильное расширение`
        : `Файлы ${files} имеют неправильное расширение`,
  },
  "file-upload.extension-rejected-extended": {
    description: "Error label for rejected extension",
    components: ["FileUpload"],
    et: (files: string, validTypes: string) =>
      `Fail(id) ${files} on vale laiendiga. Lubatud laiendid: ${validTypes}`,
    en: (files: string, validTypes: string) =>
      `File(s) ${files} have the wrong extension. Allowed extensions: ${validTypes}`,
    ru: (files: string, validTypes: string) =>
      `Файл(ы) ${files} имеют неправильное расширение. Разрешённые расширения: ${validTypes}`,
  },
  "file-upload.failed": {
    description:
      "Appended, for assistive technology only, to the name of a file marked invalid",
    components: ["FileUpload"],
    et: "Sobimatu fail",
    en: "Invalid file",
    ru: "Недопустимый файл",
  },
  "file-upload.cleared": {
    description: "Announced to assistive technology when all files are removed",
    components: ["FileUpload"],
    et: "Kõik failid eemaldatud",
    en: "All files removed",
    ru: "Все файлы удалены",
  },
  "file-upload.remove-all": {
    description:
      "Accessible name of the clear button, which sits next to each file's own remove button",
    components: ["FileUpload"],
    et: "Eemalda kõik failid",
    en: "Remove all files",
    ru: "Удалить все файлы",
  },
  "file-dropzone.required": {
    description:
      "Appended to the dropzone's accessible name when the field is required",
    components: ["FileDropzone"],
    et: "Kohustuslik väli",
    en: "Required field",
    ru: "Обязательное поле",
  },
  "file-dropzone.instructions": {
    description: "Default instructions inside the dropzone",
    components: ["FileDropzone"],
    et: "Lohista failid siia või klõpsa failide valimiseks",
    en: "Drop files here, or click to browse",
    ru: "Перетащите файлы сюда или нажмите, чтобы выбрать",
  },
  "file-dropzone.selected-files": {
    description: "Accessible name for the list of selected files",
    components: ["FileDropzone"],
    et: "Valitud failid",
    en: "Selected files",
    ru: "Выбранные файлы",
  },
  "file-dropzone.file-rejected-extension": {
    description:
      "Validation message shown under a single file that has a disallowed type",
    components: ["FileDropzone"],
    et: "Failiformaat ei ole lubatud",
    en: "File format is not allowed",
    ru: "Формат файла не разрешён",
  },
  "file-dropzone.file-rejected-size": {
    description:
      "Validation message shown under a single file that is too large",
    components: ["FileDropzone"],
    et: "Fail on liiga suur",
    en: "File is too large",
    ru: "Файл слишком велик",
  },
  "file-dropzone.single-file-kept": {
    description:
      "Announced when a selection brings more files than a single-file dropzone holds",
    components: ["FileDropzone"],
    et: (file: string) => `Lisada saab ainult ühe faili, lisatud ${file}`,
    en: (file: string) => `Only one file can be added, added ${file}`,
    ru: (file: string) => `Можно добавить только один файл, добавлен ${file}`,
  },
  "file-upload.added": {
    description: "Announced to assistive technology when files are added",
    components: ["FileDropzone", "FileUpload"],
    et: (count: string) =>
      count === "1" ? "Lisatud 1 fail" : `Lisatud ${count} faili`,
    en: (count: string) =>
      count === "1" ? "1 file added" : `${count} files added`,
    ru: (count: string) => `Добавлено файлов: ${count}`,
  },
  "file-upload.duplicates-skipped": {
    description:
      "Announced when files already in the list are skipped on a repeat selection",
    components: ["FileDropzone", "FileUpload"],
    et: (files: string, count: string) =>
      count === "1"
        ? `Fail ${files} on juba lisatud`
        : `Failid ${files} on juba lisatud`,
    en: (files: string, count: string) =>
      count === "1"
        ? `File ${files} has already been added`
        : `Files ${files} have already been added`,
    ru: (files: string, count: string) =>
      count === "1"
        ? `Файл ${files} уже добавлен`
        : `Файлы ${files} уже добавлены`,
  },
  "file-upload.removed": {
    description: "Announced to assistive technology when a file is removed",
    components: ["FileDropzone", "FileUpload"],
    et: (file: string) => `Fail ${file} eemaldatud`,
    en: (file: string) => `File ${file} removed`,
    ru: (file: string) => `Файл ${file} удалён`,
  },
  "file-upload.uploaded": {
    description:
      "Announced to assistive technology when the upload of a listed file finishes",
    components: ["FileDropzone", "FileUpload"],
    et: (files: string, count: string) =>
      count === "1"
        ? `Fail ${files} üles laaditud`
        : `Failid ${files} üles laaditud`,
    en: (files: string, count: string) =>
      count === "1" ? `File ${files} uploaded` : `Files ${files} uploaded`,
    ru: (files: string, count: string) =>
      count === "1" ? `Файл ${files} загружен` : `Файлы ${files} загружены`,
  },
  "file-upload.upload-failed": {
    description:
      "Announced to assistive technology when a listed file turns invalid, e.g. after a failed upload",
    components: ["FileDropzone", "FileUpload"],
    et: (file: string) => `Faili ${file} üleslaadimine ebaõnnestus`,
    en: (file: string) => `File ${file} failed to upload`,
    ru: (file: string) => `Не удалось загрузить файл ${file}`,
  },
  "file-dropzone.error": {
    description: "Error label for dropzone",
    components: ["FileDropzone"],
    et: "Faili üleslaadimisel tekkis viga",
    en: "An error occurred while uploading the file",
    ru: "Произошла ошибка при загрузке файла",
  },
  "file-attachment.invalid": {
    description:
      "Accessible name of the error icon on an attachment marked invalid without a message of its own",
    components: ["Attachment"],
    et: "Sobimatu fail",
    en: "Invalid file",
    ru: "Недопустимый файл",
  },
  "file-attachment.uploading": {
    description:
      "Default hint label shown under the progress bar in Attachment while a file is being uploaded",
    components: ["Attachment"],
    et: "Üleslaadimine",
    en: "Uploading",
    ru: "Загрузка",
  },
  "modal.close": {
    description: "Label for modals close button",
    components: ["Modal"],
    et: "Sulge modaal",
    en: "Close modal",
    ru: "Закрыть модальное окно",
  },
  "sheet.collapse": {
    description:
      "Label for the Sheet collapse toggle when the sheet is expanded",
    components: ["Sheet"],
    et: "Ahenda",
    en: "Collapse",
    ru: "Свернуть",
  },
  "sheet.previous": {
    description: "Label for the previous sheet button",
    components: ["SheetHeader"],
    et: "Eelmine paneel",
    en: "Previous sheet",
    ru: "Предыдущая панель",
  },
  "sheet.next": {
    description: "Label for the next sheet button",
    components: ["SheetHeader"],
    et: "Järgmine paneel",
    en: "Next sheet",
    ru: "Следующая панель",
  },
  "sheet.position": {
    description: "Current position in the group of open sheets",
    components: ["SheetHeader"],
    et: (current: number, total: number) => `Paneel ${current} / ${total}`,
    en: (current: number, total: number) => `Sheet ${current} of ${total}`,
    ru: (current: number, total: number) => `Панель ${current} из ${total}`,
  },
  "sheet.expand": {
    description:
      "Label for the Sheet collapse toggle when the sheet is collapsed",
    components: ["Sheet"],
    et: "Laienda",
    en: "Expand",
    ru: "Развернуть",
  },
  "select.loading": {
    description: "Text when select options are loading",
    components: ["Select"],
    et: "Laadimine...",
    en: "Loading...",
    ru: "Загрузка...",
  },
  "select.no-options": {
    description: "Text when select has no options",
    components: ["Select"],
    et: "Valikud puuduvad",
    en: "No options",
    ru: "Нет вариантов",
  },
  "select.select-all": {
    description: "Text when select has 'select all' option",
    components: ["Select"],
    et: "Vali kõik",
    en: "Select all",
    ru: "Выбрать все",
  },
  "select.search": {
    description: "Placeholder text for search input in searchable select",
    components: ["Select"],
    et: "Otsi...",
    en: "Search...",
    ru: "Искать...",
  },
  "process-timeline.completed": {
    description:
      "Label for screen-reader that this process stage is completed (visually hidden)",
    components: ["ProcessTimeline"],
    et: "Lõpetatud",
    en: "Completed",
    ru: "Завершено",
  },
  "process-timeline.upcoming": {
    description:
      "Label for screen-reader that this process stage is upcoming (visually hidden)",
    components: ["ProcessTimeline"],
    et: "Tulemas",
    en: "Upcoming",
    ru: "Предстоит",
  },
  "stepper.completed": {
    description:
      "Label for screen-reader that this step is completed (visually hidden)",
    components: ["StepperNav"],
    et: "Lõpetatud",
    en: "Completed",
    ru: "Завершено",
  },
  "stepper.not-completed": {
    description:
      "Label for screen-reader that this step is not completed (visually hidden)",
    components: ["StepperNav"],
    et: "Lõpetamata",
    en: "Not completed",
    ru: "Не завершено",
  },
  "stepper.error": {
    description:
      "Label for screen-reader that this step has errors (visually hidden)",
    components: ["HorizontalStepper"],
    et: "Viga",
    en: "Error",
    ru: "Ошибка",
  },
  "skeleton.loading": {
    description: "Announced by screen-readers when skeleton is loading",
    components: ["Skeleton"],
    et: "Laadimine",
    en: "Loading",
    ru: "Загрузка",
  },
  "skeleton.loading-completed": {
    description:
      "Announced by screen-readers when skeleton has completed loading",
    components: ["Skeleton"],
    et: "Laadimine lõpetatud",
    en: "Loading completed",
    ru: "Загрузка завершена",
  },
  "spinner.loading": {
    description: "Announced by screen-readers when spinner is loading",
    components: ["Spinner"],
    et: "Laadimine",
    en: "Loading",
    ru: "Загрузка",
  },
  "table.loading": {
    description: "Shown when table is loading",
    components: ["Table"],
    et: "Tabel laeb",
    en: "Table is loading",
    ru: "Таблица загружается",
  },
  "table.empty": {
    description: "Shown when table is empty",
    components: ["Table"],
    et: "Tulemused puuduvad",
    en: "No results",
    ru: "Нет результатов",
  },
  "table.error": {
    description: "Shown when table is in error state",
    components: ["Table"],
    et: "Tabeli andmete pärimisel tekkis viga",
    en: "An error occurred while retrieving table data",
    ru: "Произошла ошибка при получении данных таблицы",
  },
  "table.filter": {
    description: "Label for filter toggle",
    components: ["Table", "TableFilter"],
    et: "Filtreeri",
    en: "Filter",
    ru: "Фильтровать",
  },
  "table.filter.select-all": {
    description: "Label for selecting all",
    components: ["Table", "TableFilter"],
    et: "Vali kõik",
    en: "Select all",
    ru: "Выбрать все",
  },
  "table.filter.remove-all": {
    description: "Label for removing all",
    components: ["Table", "TableFilter"],
    et: "Eemalda kõik",
    en: "Remove all",
    ru: "Удалить все",
  },
  "filter.clear-selection": {
    description: "Label for the clear-selection action in the Filter dropdown",
    components: ["Filter"],
    et: "Tühjenda valik",
    en: "Clear selection",
    ru: "Очистить выбор",
  },
  "table.filter.no-options": {
    description: "When select filter has no options",
    components: ["Table", "TableFilter"],
    et: "Valikud puuduvad",
    en: "No options",
    ru: "Нет вариантов",
  },
  "table.filter.validation.no-spaces": {
    description: "Filter validation error - Text can not start with spaces",
    components: ["Table", "TableFilter"],
    et: "Tekst ei tohi alata tühikutega",
    en: "Filter text cant start with spaces",
    ru: "Текст фильтра не может начинаться с пробелов",
  },
  "table.filter.validation.min-length": {
    description: "Filter validation error - Text is too short",
    components: ["Table", "TableFilter"],
    et: (count: number) =>
      count === 1
        ? `Sisesta vähemalt ${count} tähemärk`
        : `Sisesta vähemalt ${count} tähemärki`,
    en: (count: number) =>
      count === 1
        ? `Min length is ${count} char`
        : `Min length is ${count} chars`,
    ru: (count: number) =>
      count === 1
        ? `Минимальная длина ${count} знак`
        : `Минимальная длина ${count} знаков`,
  },
  "table.filter.validation.to-before-from": {
    description: "Filter validation error - End date is before start date",
    components: ["Table", "TableFilter"],
    et: "Lõppkuupäev on enne alguskuupäeva",
    en: "End date must be after start date",
    ru: "Дата окончания предшествует дате начала",
  },
  "table.filter.from": {
    description: "Label for date filter from",
    components: ["Table", "TableFilter"],
    et: "Kuupäev alates",
    en: "Date from",
    ru: "Дата с",
  },
  "table.filter.to": {
    description: "Label for date filter until",
    components: ["Table", "TableFilter"],
    et: "Kuupäev kuni",
    en: "Date until",
    ru: "Дата до",
  },
  "table.toggle-sub-row": {
    description: "Toggle sub row button (Visually hidden)",
    components: ["Table"],
    et: (isExpaned: boolean) => (isExpaned ? "Sulge alamrida" : "Ava alamrida"),
    en: (isExpaned: boolean) => (isExpaned ? "Close subrow" : "Open subrow"),
    ru: (isExpaned: boolean) =>
      isExpaned ? "Закрыть подстроку" : "Открыть подстроку",
  },
  "table.select-all": {
    description: "Row selection - Label for check in table header",
    components: ["Table"],
    et: "Vali kõik read",
    en: "Select all rows",
    ru: "Выбрать все строки",
  },
  "table.select-row": {
    description: "Row selection - Label for check in table row",
    components: ["Table"],
    et: "Vali rida",
    en: "Select row",
    ru: "Выбрать строку",
  },
  "table-card.select-row": {
    description: "Accessible label for the TableCard selection checkbox",
    components: ["TableCard"],
    et: "Vali rida",
    en: "Select row",
    ru: "Выбрать строку",
  },
  "table.sort": {
    description:
      "Accessible label for a column sort button. Receives the current sort direction and, optionally, the column label so screen readers announce which column is sorted.",
    components: ["Table"],
    et: (direction: "asc" | "desc" | false, columnLabel?: string) => {
      const col = columnLabel ? ` veergu ${columnLabel}` : "";
      if (direction === "asc") return `Sorteeri${col} kahanevalt`;
      if (direction === "desc") return `Eemalda${col} sorteerimine`;
      return `Sorteeri${col} kasvavalt`;
    },
    en: (direction: "asc" | "desc" | false, columnLabel?: string) => {
      const by = columnLabel ? ` by ${columnLabel}` : "";
      if (direction === "asc") return `Sort${by} descending`;
      if (direction === "desc") return `Remove sorting${by}`;
      return `Sort${by} ascending`;
    },
    ru: (direction: "asc" | "desc" | false, columnLabel?: string) => {
      const col = columnLabel ? ` по столбцу ${columnLabel}` : "";
      if (direction === "asc") return `Сортировать${col} по убыванию`;
      if (direction === "desc") return `Отменить сортировку${col}`;
      return `Сортировать${col} по возрастанию`;
    },
  },
  "table.no-data": {
    description: "Default placeholder when table data is empty",
    components: ["Table"],
    et: "Andmed puuduvad",
    en: "No data",
    ru: "Нет данных",
  },
  "table.row-details": {
    description: "Accessible label of the expand row toggle",
    components: ["Table"],
    et: "Rea üksikasjad",
    en: "Row details",
    ru: "Сведения о строке",
  },
  "table.filter-input": {
    description: "Accessible label for a column filter input",
    components: ["Table"],
    et: (column: string) => `Filtreeri ${column}`,
    en: (column: string) => `Filter ${column}`,
    ru: (column: string) => `Фильтр ${column}`,
  },
  "table.filter-placeholder": {
    description: "Placeholder shown in a column filter input",
    components: ["Table"],
    et: "Filtreeri…",
    en: "Filter…",
    ru: "Фильтр…",
  },
  "table.filter-apply": {
    description: "Apply action in the built-in column filter popover footer",
    components: ["Table"],
    et: "Filtreeri",
    en: "Apply",
    ru: "Применить",
  },
  "table.filter-clear": {
    description: "Clear action in the built-in column filter popover footer",
    components: ["Table"],
    et: "Tühjenda",
    en: "Clear",
    ru: "Сбросить",
  },
  "table.filter-cancel": {
    description:
      "Cancel action in the built-in column filter popover footer: closes without changing the filter",
    components: ["Table"],
    et: "Tühista",
    en: "Cancel",
    ru: "Отмена",
  },
  "table.filter-button-aria": {
    description:
      "Accessible label of the built-in column filter trigger button",
    components: ["Table"],
    et: (column: string) => `Filtreeri ${column}`,
    en: (column: string) => `Filter ${column}`,
    ru: (column: string) => `Фильтр по ${column}`,
  },
  "table.columns": {
    description: "Default label of the columns visibility trigger",
    components: ["Table"],
    et: "Veerud",
    en: "Columns",
    ru: "Колонки",
  },
  "table.select-column": {
    description: "Accessible name of the row-selection control column header",
    components: ["Table"],
    et: "Vali",
    en: "Select",
    ru: "Выбрать",
  },
  "table.expand-column": {
    description: "Accessible name of the row-expansion control column header",
    components: ["Table"],
    et: "Laienda",
    en: "Expand",
    ru: "Развернуть",
  },
  "table.reorder-column": {
    description: "Accessible name of the row-reorder control column header",
    components: ["Table"],
    et: "Järjesta",
    en: "Reorder",
    ru: "Изменить порядок",
  },
  "table.scroll-region": {
    description: "Accessible name of the horizontally scrollable table region",
    components: ["Table"],
    et: "Tabeli sisu",
    en: "Table content",
    ru: "Содержимое таблицы",
  },
  "table.drag-column": {
    description: "Accessible label of the column reorder drag handle",
    components: ["Table"],
    et: "Lohista veergu",
    en: "Drag column",
    ru: "Перетащить колонку",
  },
  "table.drag-row": {
    description: "Accessible label of the row reorder drag handle",
    components: ["Table"],
    et: "Lohista rida",
    en: "Drag row",
    ru: "Перетащить строку",
  },
  "table.reorder.pickup": {
    description:
      "Live region message when a column is picked up for keyboard reordering",
    components: ["Table"],
    et: (column: string) => `${column} valitud.`,
    en: (column: string) => `${column} picked up.`,
    ru: (column: string) => `${column} взят.`,
  },
  "table.reorder.instructions": {
    description: "Description of the column reorder drag handle",
    components: ["Table"],
    et: "Tühik või Enter valib ja paigutab, vasak- ja paremnool liigutavad, Escape tühistab.",
    en: "Space or Enter picks up and drops, Left and Right arrows move, Escape cancels.",
    ru: "Пробел или Enter берёт и ставит, стрелки влево и вправо перемещают, Escape отменяет.",
  },
  "table.reorder.move": {
    description:
      "Live region message while a picked-up column is moved between positions",
    components: ["Table"],
    et: (column: string, position: number) =>
      `Veerg ${column} positsioonil ${position}.`,
    en: (column: string, position: number) =>
      `Column ${column} at position ${position}.`,
    ru: (column: string, position: number) =>
      `Столбец ${column} на позиции ${position}.`,
  },
  "table.reorder.drop": {
    description: "Live region message when a column is dropped",
    components: ["Table"],
    et: (column: string, position: number) =>
      `Veerg ${column} paigutatud positsioonile ${position}.`,
    en: (column: string, position: number) =>
      `Column ${column} moved to position ${position}.`,
    ru: (column: string, position: number) =>
      `Столбец ${column} перемещён на позицию ${position}.`,
  },
  "table.reorder.cancel": {
    description: "Live region message when column reorder is cancelled",
    components: ["Table"],
    et: "Veeru ümberjärjestamine tühistatud.",
    en: "Column reordering cancelled.",
    ru: "Перестановка столбцов отменена.",
  },
  "table.row-reorder.pickup": {
    description:
      "Live region message when a row is picked up for keyboard reordering",
    components: ["Table"],
    et: (position: number) => `Rida ${position} valitud.`,
    en: (position: number) => `Row ${position} picked up.`,
    ru: (position: number) => `Строка ${position} взята.`,
  },
  "table.row-reorder.instructions": {
    description: "Description of the row reorder drag handle",
    components: ["Table"],
    et: "Tühik või Enter valib ja paigutab, üles- ja allanool liigutavad, Escape tühistab.",
    en: "Space or Enter picks up and drops, Up and Down arrows move, Escape cancels.",
    ru: "Пробел или Enter берёт и ставит, стрелки вверх и вниз перемещают, Escape отменяет.",
  },
  "table.row-reorder.move": {
    description:
      "Live region message while a picked-up row is moved between positions",
    components: ["Table"],
    et: (position: number) => `Rida liigutatud positsioonile ${position}.`,
    en: (position: number) => `Row moved to position ${position}.`,
    ru: (position: number) => `Строка перемещена на позицию ${position}.`,
  },
  "table.row-reorder.drop": {
    description: "Live region message when a row is dropped",
    components: ["Table"],
    et: (position: number) => `Rida paigutatud positsioonile ${position}.`,
    en: (position: number) => `Row dropped at position ${position}.`,
    ru: (position: number) => `Строка размещена на позиции ${position}.`,
  },
  "table.row-reorder.cancel": {
    description: "Live region message when row reorder is cancelled",
    components: ["Table"],
    et: "Ridade ümberjärjestamine tühistatud.",
    en: "Row reordering cancelled.",
    ru: "Перестановка строк отменена.",
  },
  "tooltip.icon-trigger": {
    description: "Label we use for icons that are tooltip triggers",
    components: ["TooltipTrigger"],
    et: "Kuva tööriistavihje",
    en: "Show tooltip",
    ru: "Показать подсказку",
  },
  "info-button.label": {
    description: "Info button default label",
    components: ["InfoButton"],
    et: "Lisainfo",
    en: "More information",
    ru: "Дополнительная информация",
  },
  "scroll-fade.label": {
    description: "Default label for the scrollable region",
    components: ["ScrollFade"],
    et: "Keritav sisu",
    en: "Scrollable content",
    ru: "Прокручиваемая область",
  },
  "pagination.title": {
    description: "Label of the pagination",
    components: ["Table", "Pagination"],
    et: "Lehed",
    en: "Pages",
    ru: "Страницы",
  },
  "pagination.page": {
    description:
      "Label of individual page numbers. The current page is conveyed by `aria-current`, not by the label.",
    components: ["Table", "Pagination"],
    et: (page: number) => `Leht ${page}`,
    en: (page: number) => `Page ${page}`,
    ru: (page: number) => `Страница ${page}`,
  },
  "pagination.prev-page": {
    description: "Previous page button label",
    components: ["Table", "Pagination"],
    et: "Eelmine leht",
    en: "Previous page",
    ru: "Предыдущая страница",
  },
  "pagination.next-page": {
    description: "Next page button label",
    components: ["Table", "Pagination"],
    et: "Järgmine leht",
    en: "Next page",
    ru: "Следущая страница",
  },
  "pagination.results": {
    description:
      "Total results text. Returns the full localised string with count embedded — locales decide their own word order.",
    components: ["Table", "Pagination"],
    et: (count?: number) =>
      `${count ?? 0} ${count === 1 ? "tulemus" : "tulemust"}`,
    en: (count?: number) =>
      `${count ?? 0} ${count === 1 ? "result" : "results"}`,
    ru: (count?: number) => `Результатов: ${count ?? 0}`,
  },
  "pagination.page-size": {
    description: "Label of page size select",
    components: ["Table", "Pagination"],
    et: "Kuva korraga",
    en: "Show per page",
    ru: "Показывать по",
  },
  "pagination.page-status": {
    description:
      "Status message announced to screen readers via an aria-live region when the page changes.",
    components: ["Pagination"],
    et: (page?: number, total?: number) => `Leht ${page ?? 0} / ${total ?? 0}`,
    en: (page?: number, total?: number) => `Page ${page ?? 0} of ${total ?? 0}`,
    ru: (page?: number, total?: number) =>
      `Страница ${page ?? 0} из ${total ?? 0}`,
  },
  "pagination.page-title": {
    description:
      "Title of the mobile page-jump picker sheet, shown when `showModalTitle` is enabled.",
    components: ["Pagination"],
    et: "Vali leht",
    en: "Select page",
    ru: "Выберите страницу",
  },
  "pagination.page-size-title": {
    description:
      "Title of the mobile page-size picker sheet, shown when `showModalTitle` is enabled.",
    components: ["Pagination"],
    et: "Tulemusi lehel",
    en: "Results per page",
    ru: "Результатов на странице",
  },
  "table-of-contents.title": {
    description: "Title of the table of contents",
    components: ["TableOfContents"],
    et: "Sisukord",
    en: "Table of contents",
    ru: "Содержание",
  },
  "truncate.see-more": {
    description: "See more button label",
    components: ["Truncate"],
    et: "Näita rohkem",
    en: "Show more",
    ru: "Показать больше",
  },
  "truncate.see-less": {
    description: "See less button label",
    components: ["Truncate"],
    et: "Näita vähem",
    en: "Show less",
    ru: "Скрыть",
  },
  "vertical-progress.edit": {
    description: "Edit button label",
    components: ["VerticalProgressItem"],
    et: "Muuda",
    en: "Edit",
    ru: "редактировать",
  },
  "numberField.decrement": {
    description: "Label for screen-reader for number field decrease button",
    components: ["NumberField"],
    et: (_count: string | number) => "Vähenda",
    en: (_count: string | number) => "Decrease",
    ru: (_count: string | number) => "Уменьшить",
  },
  "numberField.increment": {
    description: "Label for screen-reader for number field increase button",
    components: ["NumberField"],
    et: (_count: string | number) => "Suurenda",
    en: (_count: string | number) => "Increase",
    ru: (_count: string | number) => "Увеличить",
  },
  "numberField.quantityUpdated": {
    description:
      "Label for screen-reader when quantity get updated by button click",
    components: ["NumberField"],
    et: (count: string | number, suffix?: string) =>
      suffix ? `${count} ${suffix}` : `${count}`,
    en: (count: string | number, suffix?: string) =>
      suffix ? `${count} ${suffix}` : `${count}`,
    ru: (count: string | number, suffix?: string) =>
      suffix ? `${count} ${suffix}` : `${count}`,
  },
  "sidenav.back": {
    description:
      "Visually hidden text before the parent's name on the side navigation's back-to-parent button",
    components: ["Sidenav"],
    et: "Tagasi",
    en: "Back",
    ru: "Назад",
  },
  "sidenav.backToMainMenu": {
    description: "Side navigation label",
    components: ["Sidenav"],
    et: "Peamenüüsse",
    en: "Back to main menu",
    ru: "Назад в главное меню",
  },
  "sidenav.collapse": {
    description: "Label for the desktop sidenav collapse/expand button",
    components: ["Sidenav"],
    et: (isCollapsed: boolean) =>
      isCollapsed ? "Laienda menüü" : "Ahenda menüü",
    en: (isCollapsed: boolean) =>
      isCollapsed ? "Expand menu" : "Collapse menu",
    ru: (isCollapsed: boolean) =>
      isCollapsed ? "Развернуть меню" : "Свернуть меню",
  },
  "sidenav.toggle": {
    description: "Label for sidenav toggle on mobile",
    components: ["Sidenav"],
    et: "Menüü",
    en: "Menu",
    ru: "Меню",
  },
  "sidenav.toggleSubmenu": {
    description: "Label for sidenav submenu toggle",
    components: ["Sidenav"],
    et: (value: string) => `${value} alammenüü`,
    en: (value: string) => `${value} submenu`,
    ru: (value: string) => `Подменю ${value}`,
  },
  "buttonGroup.menu": {
    description: "Fallback label for ButtonGroup mobile dropdown trigger",
    components: ["ButtonGroup"],
    et: "Menüü",
    en: "Menu",
    ru: "Меню",
  },
  carousel: {
    description: "Role description for the carousel region",
    components: ["CarouselContent"],
    et: "karussell",
    en: "carousel",
    ru: "карусель",
  },
  "carousel.label": {
    description: "Default label for the carousel region",
    components: ["CarouselContent"],
    et: "Karussell",
    en: "Carousel",
    ru: "Карусель",
  },
  "carousel.slide": {
    description: "Live announcement when the carousel moves to another slide",
    components: ["CarouselContent"],
    et: (slideNumber: number, totalNumber: number) =>
      `Slaid ${slideNumber} / ${totalNumber}`,
    en: (slideNumber: number, totalNumber: number) =>
      `Slide ${slideNumber} of ${totalNumber}`,
    ru: (slideNumber: number, totalNumber: number) =>
      `Слайд ${slideNumber} из ${totalNumber}`,
  },
  "carousel.slideLabel": {
    description: "Label for carousel slide",
    components: ["CarouselContent"],
    et: (slideNumber: number, totalNumber: number) =>
      `${slideNumber} / ${totalNumber}`,
    en: (slideNumber: number, totalNumber: number) =>
      `${slideNumber} of ${totalNumber}`,
    ru: (slideNumber: number, totalNumber: number) =>
      `${slideNumber} из ${totalNumber}`,
  },
  "carousel.slideRoleDescription": {
    description: "Role description for carousel slide",
    components: ["CarouselContent"],
    et: "slaid",
    en: "slide",
    ru: "слайд",
  },
  "carousel.slides": {
    description: "Label for the carousel indicators group",
    components: ["CarouselIndicators"],
    et: "Slaidid",
    en: "Slides",
    ru: "Слайды",
  },
  "carousel.moveForward": {
    description: "Label for carousel next button",
    components: ["CarouselIndicators", "CarouselNavigation"],
    et: "Liigu edasi",
    en: "Move forward",
    ru: "Двигаться вперёд",
  },
  "carousel.moveBack": {
    description: "Label for carousel previous button",
    components: ["CarouselIndicators", "CarouselNavigation"],
    et: "Liigu tagasi",
    en: "Move back",
    ru: "Двигаться назад",
  },
  "carousel.showSlide": {
    description: "Label for carousel slide indicator",
    components: ["CarouselIndicators"],
    et: (slideNumber: number) => `Slaid ${slideNumber}`,
    en: (slideNumber: number) => `Slide ${slideNumber}`,
    ru: (slideNumber: number) => `Слайд ${slideNumber}`,
  },
  "date-picker.january": {
    description: "Label for january month",
    components: ["DatePicker"],
    et: "Jaanuar",
    en: "January",
    ru: "Январь",
  },
  "date-picker.february": {
    description: "Label for february month",
    components: ["DatePicker"],
    et: "Veebruar",
    en: "February",
    ru: "Февраль",
  },
  "date-picker.march": {
    description: "Label for march month",
    components: ["DatePicker"],
    et: "Märts",
    en: "March",
    ru: "Март",
  },
  "date-picker.april": {
    description: "Label for april month",
    components: ["DatePicker"],
    et: "Aprill",
    en: "April",
    ru: "Апрель",
  },
  "date-picker.may": {
    description: "Label for may month",
    components: ["DatePicker"],
    et: "Mai",
    en: "May",
    ru: "Май",
  },
  "date-picker.june": {
    description: "Label for june month",
    components: ["DatePicker"],
    et: "Juuni",
    en: "June",
    ru: "Июнь",
  },
  "date-picker.july": {
    description: "Label for july month",
    components: ["DatePicker"],
    et: "Juuli",
    en: "July",
    ru: "Июль",
  },
  "date-picker.august": {
    description: "Label for august month",
    components: ["DatePicker"],
    et: "August",
    en: "August",
    ru: "Август",
  },
  "date-picker.september": {
    description: "Label for september month",
    components: ["DatePicker"],
    et: "September",
    en: "September",
    ru: "Сентябрь",
  },
  "date-picker.october": {
    description: "Label for october month",
    components: ["DatePicker"],
    et: "Oktoober",
    en: "October",
    ru: "Октябрь",
  },
  "date-picker.november": {
    description: "Label for november month",
    components: ["DatePicker"],
    et: "November",
    en: "November",
    ru: "Ноябрь",
  },
  "date-picker.december": {
    description: "Label for december month",
    components: ["DatePicker"],
    et: "Detsember",
    en: "December",
    ru: "Декабрь",
  },
  "date-picker.january-short": {
    description: "Short label for january month",
    components: ["DatePicker"],
    et: "Jaan",
    en: "Jan",
    ru: "Янв",
  },
  "date-picker.february-short": {
    description: "Short label for february month",
    components: ["DatePicker"],
    et: "Veebr",
    en: "Feb",
    ru: "Фев",
  },
  "date-picker.march-short": {
    description: "Short label for march month",
    components: ["DatePicker"],
    et: "Märts",
    en: "Mar",
    ru: "Мар",
  },
  "date-picker.april-short": {
    description: "Short label for april month",
    components: ["DatePicker"],
    et: "Apr",
    en: "Apr",
    ru: "Апр",
  },
  "date-picker.may-short": {
    description: "Short label for may month",
    components: ["DatePicker"],
    et: "Mai",
    en: "May",
    ru: "Май",
  },
  "date-picker.june-short": {
    description: "Short label for june month",
    components: ["DatePicker"],
    et: "Juuni",
    en: "Jun",
    ru: "Июн",
  },
  "date-picker.july-short": {
    description: "Short label for july month",
    components: ["DatePicker"],
    et: "Juuli",
    en: "Jul",
    ru: "Июл",
  },
  "date-picker.august-short": {
    description: "Short label for august month",
    components: ["DatePicker"],
    et: "Aug",
    en: "Aug",
    ru: "Авг",
  },
  "date-picker.september-short": {
    description: "Short label for september month",
    components: ["DatePicker"],
    et: "Sept",
    en: "Sep",
    ru: "Сен",
  },
  "date-picker.october-short": {
    description: "Short label for october month",
    components: ["DatePicker"],
    et: "Okt",
    en: "Oct",
    ru: "Окт",
  },
  "date-picker.november-short": {
    description: "Short label for november month",
    components: ["DatePicker"],
    et: "Nov",
    en: "Nov",
    ru: "Ноя",
  },
  "date-picker.december-short": {
    description: "Short label for december month",
    components: ["DatePicker"],
    et: "Dets",
    en: "Dec",
    ru: "Дек",
  },
  "date-picker.monday": {
    description: "Label for Monday",
    components: ["DatePicker"],
    et: "Esmaspäev",
    en: "Monday",
    ru: "Понедельник",
  },
  "date-picker.tuesday": {
    description: "Label for Tuesday",
    components: ["DatePicker"],
    et: "Teisipäev",
    en: "Tuesday",
    ru: "Вторник",
  },
  "date-picker.wednesday": {
    description: "Label for Wednesday",
    components: ["DatePicker"],
    et: "Kolmapäev",
    en: "Wednesday",
    ru: "Среда",
  },
  "date-picker.thursday": {
    description: "Label for Thursday",
    components: ["DatePicker"],
    et: "Neljapäev",
    en: "Thursday",
    ru: "Четверг",
  },
  "date-picker.friday": {
    description: "Label for Friday",
    components: ["DatePicker"],
    et: "Reede",
    en: "Friday",
    ru: "Пятница",
  },
  "date-picker.saturday": {
    description: "Label for Saturday",
    components: ["DatePicker"],
    et: "Laupäev",
    en: "Saturday",
    ru: "Суббота",
  },
  "date-picker.sunday": {
    description: "Label for Sunday",
    components: ["DatePicker"],
    et: "Pühapäev",
    en: "Sunday",
    ru: "Воскресенье",
  },
  "date-picker.monday-short": {
    description: "Short label for Monday",
    components: ["DatePicker"],
    et: "E",
    en: "Mon",
    ru: "Пн",
  },
  "date-picker.tuesday-short": {
    description: "Short label for Tuesday",
    components: ["DatePicker"],
    et: "T",
    en: "Tue",
    ru: "Вт",
  },
  "date-picker.wednesday-short": {
    description: "Short label for Wednesday",
    components: ["DatePicker"],
    et: "K",
    en: "Wed",
    ru: "Ср",
  },
  "date-picker.thursday-short": {
    description: "Short label for Thursday",
    components: ["DatePicker"],
    et: "N",
    en: "Thu",
    ru: "Чт",
  },
  "date-picker.friday-short": {
    description: "Short label for Friday",
    components: ["DatePicker"],
    et: "R",
    en: "Fri",
    ru: "Пт",
  },
  "date-picker.saturday-short": {
    description: "Short label for Saturday",
    components: ["DatePicker"],
    et: "L",
    en: "Sat",
    ru: "Сб",
  },
  "date-picker.sunday-short": {
    description: "Short label for Sunday",
    components: ["DatePicker"],
    et: "P",
    en: "Sun",
    ru: "Вс",
  },
  "date-picker.today": {
    description:
      'Prefix announced by assistive tech before the date when a day cell represents today (e.g., "Today, Friday, 16 May").',
    components: ["DatePicker"],
    et: "Täna",
    en: "Today",
    ru: "Сегодня",
  },
  "date-picker.go-next-month": {
    description: "Label for next month navigation",
    components: ["DatePicker"],
    et: "Järgmine kuu",
    en: "Next month",
    ru: "Следующий месяц",
  },
  "date-picker.calendar-nav": {
    description:
      "ARIA label for the calendar navigation toolbar (prev/next + month/year selectors).",
    components: ["DatePicker"],
    et: "Kalendri navigeerimine",
    en: "Calendar navigation",
    ru: "Навигация по календарю",
  },
  "date-picker.choose-month": {
    description: "ARIA label for the month-picker grid.",
    components: ["DatePicker"],
    et: "Vali kuu",
    en: "Choose month",
    ru: "Выберите месяц",
  },
  "date-picker.choose-year": {
    description: "ARIA label for the year-picker grid.",
    components: ["DatePicker"],
    et: "Vali aasta",
    en: "Choose year",
    ru: "Выберите год",
  },
  "date-picker.week-number": {
    description:
      "ARIA label announced for the ISO week-number cell at the start of each row.",
    components: ["DatePicker"],
    et: (n: number) => `Nädal ${n}`,
    en: (n: number) => `Week ${n}`,
    ru: (n: number) => `Неделя ${n}`,
  },
  "date-picker.go-prev-month": {
    description: "Label for previous month navigation",
    components: ["DatePicker"],
    et: "Eelmine kuu",
    en: "Previous month",
    ru: "Предыдущий месяц",
  },
  "date-picker.select-month": {
    description: "Label for month selection dropdown",
    components: ["DatePicker"],
    et: "Vali kuu",
    en: "Select month",
    ru: "Выберите месяц",
  },
  "date-picker.select-year": {
    description: "Label for year selection dropdown",
    components: ["DatePicker"],
    et: "Vali aasta",
    en: "Select year",
    ru: "Выберите год",
  },
  "date-picker.clear-date": {
    description:
      "Label for the button that clears the selected date from the input field.",
    components: ["DatePicker", "DateField", "DateTimeField"],
    et: "Tühjenda kuupäev",
    en: "Clear date",
    ru: "Очистить дату",
  },
  "date-picker.open-calendar": {
    description: "Label for the button that opens the date picker calendar.",
    components: ["DatePicker", "DateField", "DateTimeField"],
    et: "Ava kalender",
    en: "Open calendar",
    ru: "Открыть календарь",
  },
  "date-picker.previous-years": {
    description: "Label for showing previous years in year-grid.",
    components: ["DatePicker"],
    et: "Eelnevad aastad",
    en: "Previous years",
    ru: "Предыдущие годы",
  },
  "date-picker.next-years": {
    description: "Label for showing next years in year-grid.",
    components: ["DatePicker"],
    et: "Järgmised aastad",
    en: "Next years",
    ru: "Следующие годы",
  },
  "date-field.remove-chip": {
    description:
      "Label for the remove button on a selected-date chip inside the date field.",
    components: ["DateField"],
    et: (label: string) => `Eemalda ${label}`,
    en: (label: string) => `Remove ${label}`,
    ru: (label: string) => `Удалить ${label}`,
  },
  "date-field.calendar-dialog": {
    description:
      "ARIA label for the calendar popover dialog opened from the date field.",
    components: ["DateField"],
    et: "Vali kuupäev",
    en: "Choose date",
    ru: "Выберите дату",
  },
  "date-field.modal-title": {
    description: "Title shown in the mobile date picker modal header.",
    components: ["DateField", "DateTimeField"],
    et: "Kuupäev",
    en: "Date",
    ru: "Дата",
  },
  "date-field.confirm": {
    description:
      "Label for the confirm button in the mobile date picker modal.",
    components: ["DateField", "DateTimeField"],
    et: "Kinnita",
    en: "Confirm",
    ru: "Подтвердить",
  },
  "date-field.cancel": {
    description: "Label for the cancel button in the mobile date picker modal.",
    components: ["DateField"],
    et: "Tühista",
    en: "Cancel",
    ru: "Отмена",
  },
  "date-time-field.time-heading": {
    description:
      "Heading rendered above the time picker in the date-time field.",
    components: ["DateTimeField"],
    et: "Kellaaeg",
    en: "Time",
    ru: "Время",
  },
  "date-time-field.time-heading-from": {
    description:
      "Heading above the start-time picker in the date-time field range mode.",
    components: ["DateTimeField"],
    et: "Algusaeg",
    en: "Start time",
    ru: "Время начала",
  },
  "date-time-field.time-heading-to": {
    description:
      "Heading above the end-time picker in the date-time field range mode.",
    components: ["DateTimeField"],
    et: "Lõpuaeg",
    en: "End time",
    ru: "Время окончания",
  },
  "date-time-field.range-time-switch": {
    description:
      "Accessible name of the start/end tab list above the date-time field range time picker.",
    components: ["DateTimeField"],
    et: "Määratav aeg",
    en: "Time to set",
    ru: "Устанавливаемое время",
  },
  "date-time-field.time-not-picked": {
    description:
      "Read by screen readers in place of the --:-- shown for a date-time field range end whose time is not picked yet.",
    components: ["DateTimeField"],
    et: "kellaaeg valimata",
    en: "time not selected",
    ru: "время не выбрано",
  },
  "date-time-field.range-end-active": {
    description:
      "Announced when picking a start time slot switches the date-time field range picker to the end time.",
    components: ["DateTimeField"],
    et: "Vali lõpuaeg",
    en: "Choose the end time",
    ru: "Выберите время окончания",
  },
  "date-time-field.select-time": {
    description:
      "Footer link in the multi-step date-time field calendar that advances to the time picker; also announced when the field moves there automatically.",
    components: ["DateTimeField"],
    et: "Vali kellaaeg",
    en: "Select time",
    ru: "Выбрать время",
  },
  "date-time-field.back": {
    description:
      "Back link in the multi-step date-time field time picker that returns to the calendar.",
    components: ["DateTimeField"],
    et: "Tagasi",
    en: "Back",
    ru: "Назад",
  },
  "date-time-field.next": {
    description:
      "Button in the multi-step date-time field modal that advances from the calendar to the time step.",
    components: ["DateTimeField"],
    et: "Edasi",
    en: "Next",
    ru: "Далее",
  },
  "date-time-field.pick-dates-first": {
    description:
      "Shown in place of the date-time field's start/end time slots until both range dates are picked.",
    components: ["DateTimeField"],
    et: "Kellaaegade valimiseks vali kõigepealt kalendrist algus- ja lõppkuupäev.",
    en: "To choose the times, first pick the start and end dates in the calendar.",
    ru: "Чтобы выбрать время, сначала выберите в календаре даты начала и окончания.",
  },
  "date-time-field.picker-dialog": {
    description:
      "ARIA label for the calendar and time picker popover opened from the date-time field.",
    components: ["DateTimeField"],
    et: "Vali kuupäev ja kellaaeg",
    en: "Choose date and time",
    ru: "Выберите дату и время",
  },
  "date-time-field.modal-title": {
    description: "Title shown in the mobile date-time picker modal header.",
    components: ["DateTimeField"],
    et: "Kuupäev ja kellaaeg",
    en: "Date and time",
    ru: "Дата и время",
  },
  "text-editor.bold": {
    description: "Label for the bold button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Paks kiri",
    en: "Bold",
    ru: "Полужирный",
  },
  "text-editor.italic": {
    description: "Label for the italic button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Kaldkiri",
    en: "Italic",
    ru: "Курсив",
  },
  "text-editor.underline": {
    description: "Label for the underline button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Allakriipsutus",
    en: "Underline",
    ru: "Подчёркнутый",
  },
  "text-editor.strike": {
    description:
      "Label for the strikethrough button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Läbikriipsutus",
    en: "Strikethrough",
    ru: "Зачёркнутый",
  },
  "text-editor.align.left": {
    description: "Label for the align left button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Joonda vasakule",
    en: "Align left",
    ru: "По левому краю",
  },
  "text-editor.align.center": {
    description:
      "Label for the align center button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Joonda keskele",
    en: "Align center",
    ru: "По центру",
  },
  "text-editor.align.right": {
    description: "Label for the align right button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Joonda paremale",
    en: "Align right",
    ru: "По правому краю",
  },
  "text-editor.align.justify": {
    description: "Label for the justify button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Rööpjoondus",
    en: "Justify",
    ru: "По ширине",
  },
  "text-editor.list.bullet": {
    description:
      "Label for the bulleted list button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Täpploend",
    en: "Bulleted list",
    ru: "Маркированный список",
  },
  "text-editor.list.ordered": {
    description:
      "Label for the numbered list button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Nummerdatud loend",
    en: "Numbered list",
    ru: "Нумерованный список",
  },
  "text-editor.indent.increase": {
    description:
      "Label for the increase indent button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Suurenda taanet",
    en: "Increase indent",
    ru: "Увеличить отступ",
  },
  "text-editor.indent.decrease": {
    description:
      "Label for the decrease indent button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Vähenda taanet",
    en: "Decrease indent",
    ru: "Уменьшить отступ",
  },
  "text-editor.color": {
    description: "Label for the text colour picker in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Tekstivärv",
    en: "Text color",
    ru: "Цвет текста",
  },
  "text-editor.background": {
    description:
      "Label for the background colour picker in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Taustavärv",
    en: "Background color",
    ru: "Цвет фона",
  },
  "text-editor.link": {
    description: "Label for the link button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Lisa link",
    en: "Insert link",
    ru: "Вставить ссылку",
  },
  "text-editor.blockquote": {
    description: "Label for the blockquote button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Tsitaat",
    en: "Blockquote",
    ru: "Цитата",
  },
  "text-editor.clean": {
    description:
      "Label for the clear formatting button in the text editor toolbar.",
    components: ["TextEditor"],
    et: "Eemalda vormindus",
    en: "Clear formatting",
    ru: "Очистить форматирование",
  },
  "time-picker.hours": {
    description: "Aria label for the hours listbox in the time picker.",
    components: ["TimePicker"],
    et: "Tunnid",
    en: "Hours",
    ru: "Часы",
  },
  "time-picker.minutes": {
    description: "Aria label for the minutes listbox in the time picker.",
    components: ["TimePicker"],
    et: "Minutid",
    en: "Minutes",
    ru: "Минуты",
  },
  "time-picker.times": {
    description:
      "Aria label for the dropdown listbox of time slots in the time picker.",
    components: ["TimePicker"],
    et: "Kellaajad",
    en: "Times",
    ru: "Время",
  },
  "time-field.clear": {
    description:
      "Label for the button that clears the selected time from the input field.",
    components: ["TimeField"],
    et: "Tühjenda kellaaeg",
    en: "Clear time",
    ru: "Очистить время",
  },
  "time-field.select-time": {
    description: "Label for the button that selects time.",
    components: ["TimeField"],
    et: "Vali kellaaeg",
    en: "Select time",
    ru: "Выбрать время",
  },
  "time-field.modal-title": {
    description: "Title shown in the mobile time picker modal header.",
    components: ["TimeField"],
    et: "Kellaaeg",
    en: "Time",
    ru: "Время",
  },
  "time-field.confirm": {
    description:
      "Label for the confirm button in the mobile time picker modal.",
    components: ["TimeField"],
    et: "Kinnita",
    en: "Confirm",
    ru: "Подтвердить",
  },
  "time-field.cancel": {
    description: "Label for the cancel button in the mobile time picker modal.",
    components: ["TimeField"],
    et: "Tühista",
    en: "Cancel",
    ru: "Отмена",
  },
  "time-picker.no-slots": {
    description:
      "Empty-state message shown in the slots/dropdown time picker when no time slots have been provided.",
    components: ["TimePicker", "TimeField"],
    et: "Aegu ei ole määratud",
    en: "No times available",
    ru: "Нет доступных вариантов",
  },
  "card-stepper.previous": {
    description: "Accessible label for the previous-step button",
    components: ["CardStepper"],
    et: "Eelmine samm",
    en: "Previous step",
    ru: "Предыдущий шаг",
  },
  "card-stepper.next": {
    description: "Accessible label for the next-step button",
    components: ["CardStepper"],
    et: "Järgmine samm",
    en: "Next step",
    ru: "Следующий шаг",
  },
  "card-stepper.open-steps": {
    description: "Accessible label for the button that opens the step list",
    components: ["CardStepper"],
    et: "Ava sammud",
    en: "Open steps",
    ru: "Открыть шаги",
  },
  "card-stepper.steps": {
    description: "Heading of the step-list sheet",
    components: ["CardStepper"],
    et: "Sammud",
    en: "Steps",
    ru: "Шаги",
  },
  "card-stepper.status": {
    description:
      'Screen-reader phrasing for the visible "N / M" counter, which reads poorly on its own',
    components: ["CardStepper"],
    et: (current: number, total: number) => `Samm ${current}, kokku ${total}`,
    en: (current: number, total: number) => `Step ${current} of ${total}`,
    ru: (current: number, total: number) => `Шаг ${current} из ${total}`,
  },
  "vertical-stepper.completed": {
    description:
      "Label for screen-reader that this step is completed (visually hidden)",
    components: ["VerticalStepper", "CardStepper"],
    et: "Lõpetatud",
    en: "Completed",
    ru: "Завершено",
  },
  "inline-edit.edit": {
    description:
      "Action appended to the inline edit trigger's accessible name, so a screen reader announces the value as editable",
    components: ["InlineEdit"],
    et: "Muuda",
    en: "Edit",
    ru: "Редактировать",
  },
  "vertical-stepper.error": {
    description:
      "Label for screen-reader that this step has error (visually hidden)",
    components: ["VerticalStepper", "CardStepper"],
    et: "Puudulik",
    en: "Error",
    ru: "Oшибка",
  },
  "vertical-stepper.disabled": {
    description:
      "Label for screen-reader that this step is not available (visually hidden)",
    components: ["VerticalStepper"],
    et: "Pole saadaval",
    en: "Not available",
    ru: "Недоступно",
  },
};

export type TediTranslationsMap<L extends Language> = {
  [K in keyof typeof translationsMap]: (typeof translationsMap)[K][L];
};

export type TranslationEntry = {
  description?: string;
  components?: string[];
} & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [L in Language]: string | ((...args: any[]) => string);
};

export type TranslationMap = Record<string, TranslationEntry>;
