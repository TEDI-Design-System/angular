# [11.0.0](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0...angular-11.0.0) (2026-12-17)


### Bug Fixes

* **checkbox:** draw tick and dash with css mask instead of icon font [#992](https://github.com/TEDI-Design-System/angular/issues/992) ([#999](https://github.com/TEDI-Design-System/angular/issues/999)) ([f20d92f](https://github.com/TEDI-Design-System/angular/commit/f20d92f60e98473b2198634b5ea9f43e4b67930f))
* **feedback-text:** add print-grayscale mixin [#934](https://github.com/TEDI-Design-System/angular/issues/934) ([#983](https://github.com/TEDI-Design-System/angular/issues/983)) ([3283bff](https://github.com/TEDI-Design-System/angular/commit/3283bff74a796968d5c2d664ebf8b9adb729022a))
* **number-field:** describe stepper buttons by label and announce via own live region [#43](https://github.com/TEDI-Design-System/angular/issues/43) ([#1015](https://github.com/TEDI-Design-System/angular/issues/1015)) ([bbb2d04](https://github.com/TEDI-Design-System/angular/commit/bbb2d04df81ff1c8289f62160002d5163a2ef401))
* **radio-group:** enter managed mode when [(value)] starts as null [#985](https://github.com/TEDI-Design-System/angular/issues/985) ([#987](https://github.com/TEDI-Design-System/angular/issues/987)) ([4fbdf57](https://github.com/TEDI-Design-System/angular/commit/4fbdf57fe19b912dcf477f4f37364eff21d0fa4c))
* **scroll-fade:** emit scrolledToTop and scrolledToBottom only when an edge is reached [#933](https://github.com/TEDI-Design-System/angular/issues/933) ([#978](https://github.com/TEDI-Design-System/angular/issues/978)) ([690e689](https://github.com/TEDI-Design-System/angular/commit/690e68952f3bc557124dfe761619d5d5befec76e))
* **sheet:** stay open when an external button is clicked again [#976](https://github.com/TEDI-Design-System/angular/issues/976) ([#979](https://github.com/TEDI-Design-System/angular/issues/979)) ([2e18235](https://github.com/TEDI-Design-System/angular/commit/2e18235daa5321ec444efd9b84c18a4ceee14a88))
* **tooltip:** stop marking router links in the trigger as buttons [#1001](https://github.com/TEDI-Design-System/angular/issues/1001) ([#1008](https://github.com/TEDI-Design-System/angular/issues/1008)) ([951cd7f](https://github.com/TEDI-Design-System/angular/commit/951cd7faf24db993632c0bd5d338536e1cd97177))


### Features

* **accordion:** add backgroundColor input to accordion item header and content [#813](https://github.com/TEDI-Design-System/angular/issues/813) ([#952](https://github.com/TEDI-Design-System/angular/issues/952)) ([5a0d8ec](https://github.com/TEDI-Design-System/angular/commit/5a0d8ec70aacf12e649a9e2e328a84b8e5a8e4e8))
* **card,icon,pagination,horizontal-stepper:** deprecate background for backgroundColor [#950](https://github.com/TEDI-Design-System/angular/issues/950) ([#951](https://github.com/TEDI-Design-System/angular/issues/951)) ([7e34da5](https://github.com/TEDI-Design-System/angular/commit/7e34da59d360af1f4a3400da20c89c2e8902d4a0))
* **collapse-button:** add expandDirection input [#932](https://github.com/TEDI-Design-System/angular/issues/932) ([8dda507](https://github.com/TEDI-Design-System/angular/commit/8dda507be4244960c1f8a016dfb12c2db90c6850))
* **collapse-button:** add expandDirection input [#932](https://github.com/TEDI-Design-System/angular/issues/932) ([d8f0fd9](https://github.com/TEDI-Design-System/angular/commit/d8f0fd9e74982924e4560cf4a805c1f420bbc550))
* **collapse,footer:** support heading levels and place mobile footer toggles inside section headings [#941](https://github.com/TEDI-Design-System/angular/issues/941) ([#961](https://github.com/TEDI-Design-System/angular/issues/961)) ([9ef6578](https://github.com/TEDI-Design-System/angular/commit/9ef6578e9941c4a33f0a49868bb4491e33a27bcf))
* **community:** remove Tag, StatusBadge and Accordion [#1029](https://github.com/TEDI-Design-System/angular/issues/1029) ([#1033](https://github.com/TEDI-Design-System/angular/issues/1033)) ([8ffbf7b](https://github.com/TEDI-Design-System/angular/commit/8ffbf7bdbe19e9621413690f6ad06d3c1e2f7b26))
* **date-time-field:** new tedi-ready component [#507](https://github.com/TEDI-Design-System/angular/issues/507) ([#522](https://github.com/TEDI-Design-System/angular/issues/522)) ([59af44c](https://github.com/TEDI-Design-System/angular/commit/59af44c5a8be7302bb7699e62c8543ddc70933c5))
* **file-dropzone,file-upload:** align stories with Figma and close parity gaps with React [#957](https://github.com/TEDI-Design-System/angular/issues/957) ([#970](https://github.com/TEDI-Design-System/angular/issues/970)) ([d08fe4a](https://github.com/TEDI-Design-System/angular/commit/d08fe4ad2c417f02832c43b4e31ca3a038ce0d22))
* **filter:** add maxHeight input [#954](https://github.com/TEDI-Design-System/angular/issues/954) ([#982](https://github.com/TEDI-Design-System/angular/issues/982)) ([d4dae59](https://github.com/TEDI-Design-System/angular/commit/d4dae5956f0d16762ed5f5dae41083e3270a65b3))
* **footer:** add responsive layout options, collapsible sections and configurable heading levels [#21](https://github.com/TEDI-Design-System/angular/issues/21) ([#841](https://github.com/TEDI-Design-System/angular/issues/841)) ([cb53c7a](https://github.com/TEDI-Design-System/angular/commit/cb53c7ae4377cf9ae56812d534eed93a1aa4ea9c))
* **footer:** add tedi-footer-list and tedi-footer-list-item to expose link groups as lists [#940](https://github.com/TEDI-Design-System/angular/issues/940) ([#959](https://github.com/TEDI-Design-System/angular/issues/959)) ([4b59f00](https://github.com/TEDI-Design-System/angular/commit/4b59f0087a304c2ff91e75967fcf5cff25b9ce89))
* **form:** let form controls take external aria-describedby ids [#938](https://github.com/TEDI-Design-System/angular/issues/938) ([#984](https://github.com/TEDI-Design-System/angular/issues/984)) ([c23eb20](https://github.com/TEDI-Design-System/angular/commit/c23eb200c611b4df1908aa56f12d38f84adb6187))
* **sheet:** add multi-sheet navigation [#926](https://github.com/TEDI-Design-System/angular/issues/926) ([#974](https://github.com/TEDI-Design-System/angular/issues/974)) ([fa2a3ac](https://github.com/TEDI-Design-System/angular/commit/fa2a3ac12e57cc9e948c490881877af1455c7b87))
* **sheet:** use Sheet for mobile overlays [#828](https://github.com/TEDI-Design-System/angular/issues/828) ([#977](https://github.com/TEDI-Design-System/angular/issues/977)) ([001d54b](https://github.com/TEDI-Design-System/angular/commit/001d54be0255ac72b5a72a826e64e5539a72277b))
* **side-nav:** restructure component api [#307](https://github.com/TEDI-Design-System/angular/issues/307) ([#564](https://github.com/TEDI-Design-System/angular/issues/564)) ([e0451ff](https://github.com/TEDI-Design-System/angular/commit/e0451ff4c8076f959a86205eb063961c103ded02))
* **spinner:** support all figma sizes [#884](https://github.com/TEDI-Design-System/angular/issues/884) ([#989](https://github.com/TEDI-Design-System/angular/issues/989)) ([41439b1](https://github.com/TEDI-Design-System/angular/commit/41439b10d337666b248340205816f1ffcdecc5bd))
* **table-card:** add table-card-stack for joined cards [#946](https://github.com/TEDI-Design-System/angular/issues/946) ([#980](https://github.com/TEDI-Design-System/angular/issues/980)) ([f5b8a91](https://github.com/TEDI-Design-System/angular/commit/f5b8a9154f2db487a6be29f78d6f5a9163141e93))
* **table-of-contents:** add scroll-spy helper for the active item [#963](https://github.com/TEDI-Design-System/angular/issues/963) ([#971](https://github.com/TEDI-Design-System/angular/issues/971)) ([9911a65](https://github.com/TEDI-Design-System/angular/commit/9911a6515fd0bba3a15661e59054174250c86dae))
* **top-nav:** add new TEDI-Ready component [#233](https://github.com/TEDI-Design-System/angular/issues/233) ([#1022](https://github.com/TEDI-Design-System/angular/issues/1022)) ([108445c](https://github.com/TEDI-Design-System/angular/commit/108445caa7dc37c1b7a90cf4e691b1dc3f9dfe07)), closes [#307](https://github.com/TEDI-Design-System/angular/issues/307) [#307](https://github.com/TEDI-Design-System/angular/issues/307) [#307](https://github.com/TEDI-Design-System/angular/issues/307) [#307](https://github.com/TEDI-Design-System/angular/issues/307) [#307](https://github.com/TEDI-Design-System/angular/issues/307) [#307](https://github.com/TEDI-Design-System/angular/issues/307) [#307](https://github.com/TEDI-Design-System/angular/issues/307) [#307](https://github.com/TEDI-Design-System/angular/issues/307) [core#189](https://github.com/core/issues/189) [#307](https://github.com/TEDI-Design-System/angular/issues/307) [#307](https://github.com/TEDI-Design-System/angular/issues/307) [#307](https://github.com/TEDI-Design-System/angular/issues/307) [#307](https://github.com/TEDI-Design-System/angular/issues/307)


### BREAKING CHANGES

* **community:** community Tag, StatusBadge and Accordion (with
AccordionIcon, AccordionItem, AccordionItemHeader, AccordionItemContent)
are removed from @tedi-design-system/angular/community. Use the TEDI-Ready
tedi-tag, tedi-status-badge and tedi-accordion instead.
* **top-nav:** The <tedi-sidenav-*> element API is removed. Wrap items in
<ul tedi-sidenav-list> and use the attribute forms instead:
<tedi-sidenav-item> -> <li tedi-sidenav-item> (same for dropdown, dropdown-item,
group-title). Dropdown groups now use [tedi-sidenav-dropdown-group-parent] +
<ul tedi-sidenav-dropdown-group-list>.
* **top-nav:** SideNavDropdownGroupComponent (tedi-sidenav-dropdown-group) and its
[tedi-sidenav-dropdown-group-parent] and ul[tedi-sidenav-dropdown-group-list] parts are removed:
nest ul[tedi-sidenav-dropdown-list] in li[tedi-sidenav-dropdown-item] instead. The dividers input
is renamed to divided, and the class tedi-sidenav--dividers to tedi-sidenav--divided.
SideNavToggleComponent.ariaLabel is replaced by label. The sidenav.toggle translation is the
plain string "Menüü" instead of open and close texts, the collapse button uses the new
sidenav.collapse key instead of toggle, and the Estonian sidenav.backToMainMenu text is
"Peamenüüsse". Tooltip triggers have aria-describedby only while the tooltip is open.
* **top-nav:** the `size` input of `nav[tedi-sidenav]` and the `SideNavItemSize` type are
removed. Use `density` instead: `large` becomes `default`, `medium` stays `medium`, `small`
becomes `compact`. `medium` and `small` used to set 14px text as well; add `textSize="small"`
to keep it. The classes `tedi-sidenav--large` and `tedi-sidenav--small` are now
`tedi-sidenav--default` and `tedi-sidenav--compact`.
* **side-nav:** The <tedi-sidenav-*> elements are removed. Wrap the items in
<ul tedi-sidenav-list> and use <li tedi-sidenav-item>, <ul tedi-sidenav-dropdown>,
<li tedi-sidenav-dropdown-item> and <li tedi-sidenav-group-title> instead.
SideNavDropdownGroupComponent (tedi-sidenav-dropdown-group) is removed: nest
<ul tedi-sidenav-dropdown-list> in <li tedi-sidenav-dropdown-item>.
* **side-nav:** The `size` input of nav[tedi-sidenav] and the SideNavItemSize type are removed.
Use `density`: `large` becomes `default`, `medium` stays `medium`, `small` becomes `compact`.
`medium` and `small` used to set 14px text as well; add `textSize="small"` to keep it. The
classes tedi-sidenav--large and tedi-sidenav--small are now tedi-sidenav--default and
tedi-sidenav--compact.
* **side-nav:** The `dividers` input is renamed to `divided`, and the class
tedi-sidenav--dividers to tedi-sidenav--divided. SideNavToggleComponent.ariaLabel is replaced
by `label`.
* **side-nav:** The sidenav.toggle translation is the plain string "Menüü" instead of open and
close texts, the collapse button uses the new sidenav.collapse key, and the Estonian
sidenav.backToMainMenu text is "Peamenüüsse". Tooltip triggers have aria-describedby only while
the tooltip is open.

# [11.0.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-11.0.0-rc.3...angular-11.0.0-rc.4) (2026-12-17)


### Features

* **community:** remove Tag, StatusBadge and Accordion [#1029](https://github.com/TEDI-Design-System/angular/issues/1029) ([#1033](https://github.com/TEDI-Design-System/angular/issues/1033)) ([8ffbf7b](https://github.com/TEDI-Design-System/angular/commit/8ffbf7bdbe19e9621413690f6ad06d3c1e2f7b26))


### BREAKING CHANGES

* **community:** community Tag, StatusBadge and Accordion (with
AccordionIcon, AccordionItem, AccordionItemHeader, AccordionItemContent)
are removed from @tedi-design-system/angular/community. Use the TEDI-Ready
tedi-tag, tedi-status-badge and tedi-accordion instead.

# [11.0.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-11.0.0-rc.2...angular-11.0.0-rc.3) (2026-12-17)


### Features

* **file-dropzone,file-upload:** align stories with Figma and close parity gaps with React [#957](https://github.com/TEDI-Design-System/angular/issues/957) ([#970](https://github.com/TEDI-Design-System/angular/issues/970)) ([d08fe4a](https://github.com/TEDI-Design-System/angular/commit/d08fe4ad2c417f02832c43b4e31ca3a038ce0d22))

# [11.0.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-11.0.0-rc.1...angular-11.0.0-rc.2) (2026-12-17)


### Features

* **top-nav:** add new TEDI-Ready component [#233](https://github.com/TEDI-Design-System/angular/issues/233) ([#1022](https://github.com/TEDI-Design-System/angular/issues/1022)) ([108445c](https://github.com/TEDI-Design-System/angular/commit/108445caa7dc37c1b7a90cf4e691b1dc3f9dfe07))

# [11.0.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.17...angular-11.0.0-rc.1) (2026-12-17)


### Features

* **sheet:** use Sheet for mobile overlays [#828](https://github.com/TEDI-Design-System/angular/issues/828) ([#977](https://github.com/TEDI-Design-System/angular/issues/977)) ([001d54b](https://github.com/TEDI-Design-System/angular/commit/001d54be0255ac72b5a72a826e64e5539a72277b))
* **side-nav:** restructure component api [#307](https://github.com/TEDI-Design-System/angular/issues/307) ([#564](https://github.com/TEDI-Design-System/angular/issues/564)) ([e0451ff](https://github.com/TEDI-Design-System/angular/commit/e0451ff4c8076f959a86205eb063961c103ded02))


### BREAKING CHANGES

* **side-nav:** The <tedi-sidenav-*> elements are removed. Wrap the items in
<ul tedi-sidenav-list> and use <li tedi-sidenav-item>, <ul tedi-sidenav-dropdown>,
<li tedi-sidenav-dropdown-item> and <li tedi-sidenav-group-title> instead.
SideNavDropdownGroupComponent (tedi-sidenav-dropdown-group) is removed: nest
<ul tedi-sidenav-dropdown-list> in <li tedi-sidenav-dropdown-item>.
* **side-nav:** The `size` input of nav[tedi-sidenav] and the SideNavItemSize type are removed.
Use `density`: `large` becomes `default`, `medium` stays `medium`, `small` becomes `compact`.
`medium` and `small` used to set 14px text as well; add `textSize="small"` to keep it. The
classes tedi-sidenav--large and tedi-sidenav--small are now tedi-sidenav--default and
tedi-sidenav--compact.
* **side-nav:** The `dividers` input is renamed to `divided`, and the class
tedi-sidenav--dividers to tedi-sidenav--divided. SideNavToggleComponent.ariaLabel is replaced
by `label`.
* **side-nav:** The sidenav.toggle translation is the plain string "Menüü" instead of open and
close texts, the collapse button uses the new sidenav.collapse key, and the Estonian
sidenav.backToMainMenu text is "Peamenüüsse". Tooltip triggers have aria-describedby only while
the tooltip is open.

# [10.1.0-rc.17](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.16...angular-10.1.0-rc.17) (2026-12-17)


### Features

* **sheet:** add multi-sheet navigation [#926](https://github.com/TEDI-Design-System/angular/issues/926) ([#974](https://github.com/TEDI-Design-System/angular/issues/974)) ([fa2a3ac](https://github.com/TEDI-Design-System/angular/commit/fa2a3ac12e57cc9e948c490881877af1455c7b87))

# [10.1.0-rc.16](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.15...angular-10.1.0-rc.16) (2026-12-16)


### Features

* **date-time-field:** new tedi-ready component [#507](https://github.com/TEDI-Design-System/angular/issues/507) ([#522](https://github.com/TEDI-Design-System/angular/issues/522)) ([59af44c](https://github.com/TEDI-Design-System/angular/commit/59af44c5a8be7302bb7699e62c8543ddc70933c5))

# [10.1.0-rc.15](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.14...angular-10.1.0-rc.15) (2026-12-16)


### Features

* **table-card:** add table-card-stack for joined cards [#946](https://github.com/TEDI-Design-System/angular/issues/946) ([#980](https://github.com/TEDI-Design-System/angular/issues/980)) ([f5b8a91](https://github.com/TEDI-Design-System/angular/commit/f5b8a9154f2db487a6be29f78d6f5a9163141e93))

# [10.1.0-rc.14](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.13...angular-10.1.0-rc.14) (2026-12-16)


### Features

* **accordion:** add backgroundColor input to accordion item header and content [#813](https://github.com/TEDI-Design-System/angular/issues/813) ([#952](https://github.com/TEDI-Design-System/angular/issues/952)) ([5a0d8ec](https://github.com/TEDI-Design-System/angular/commit/5a0d8ec70aacf12e649a9e2e328a84b8e5a8e4e8))

# [10.1.0-rc.13](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.12...angular-10.1.0-rc.13) (2026-12-16)


### Bug Fixes

* **number-field:** describe stepper buttons by label and announce via own live region [#43](https://github.com/TEDI-Design-System/angular/issues/43) ([#1015](https://github.com/TEDI-Design-System/angular/issues/1015)) ([bbb2d04](https://github.com/TEDI-Design-System/angular/commit/bbb2d04df81ff1c8289f62160002d5163a2ef401))

# [10.1.0-rc.12](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.11...angular-10.1.0-rc.12) (2026-12-15)


### Features

* **filter:** add maxHeight input [#954](https://github.com/TEDI-Design-System/angular/issues/954) ([#982](https://github.com/TEDI-Design-System/angular/issues/982)) ([d4dae59](https://github.com/TEDI-Design-System/angular/commit/d4dae5956f0d16762ed5f5dae41083e3270a65b3))

# [10.1.0-rc.11](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.10...angular-10.1.0-rc.11) (2026-12-15)


### Bug Fixes

* **scroll-fade:** emit scrolledToTop and scrolledToBottom only when an edge is reached [#933](https://github.com/TEDI-Design-System/angular/issues/933) ([#978](https://github.com/TEDI-Design-System/angular/issues/978)) ([690e689](https://github.com/TEDI-Design-System/angular/commit/690e68952f3bc557124dfe761619d5d5befec76e))


### Features

* **collapse,footer:** support heading levels and place mobile footer toggles inside section headings [#941](https://github.com/TEDI-Design-System/angular/issues/941) ([#961](https://github.com/TEDI-Design-System/angular/issues/961)) ([9ef6578](https://github.com/TEDI-Design-System/angular/commit/9ef6578e9941c4a33f0a49868bb4491e33a27bcf))

# [10.1.0-rc.10](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.9...angular-10.1.0-rc.10) (2026-12-15)


### Features

* **footer:** add tedi-footer-list and tedi-footer-list-item to expose link groups as lists [#940](https://github.com/TEDI-Design-System/angular/issues/940) ([#959](https://github.com/TEDI-Design-System/angular/issues/959)) ([4b59f00](https://github.com/TEDI-Design-System/angular/commit/4b59f0087a304c2ff91e75967fcf5cff25b9ce89))

# [10.1.0-rc.9](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.8...angular-10.1.0-rc.9) (2026-12-15)


### Features

* **footer:** add responsive layout options, collapsible sections and configurable heading levels [#21](https://github.com/TEDI-Design-System/angular/issues/21) ([#841](https://github.com/TEDI-Design-System/angular/issues/841)) ([cb53c7a](https://github.com/TEDI-Design-System/angular/commit/cb53c7ae4377cf9ae56812d534eed93a1aa4ea9c))

# [10.1.0-rc.8](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.7...angular-10.1.0-rc.8) (2026-12-15)


### Bug Fixes

* **feedback-text:** add print-grayscale mixin [#934](https://github.com/TEDI-Design-System/angular/issues/934) ([#983](https://github.com/TEDI-Design-System/angular/issues/983)) ([3283bff](https://github.com/TEDI-Design-System/angular/commit/3283bff74a796968d5c2d664ebf8b9adb729022a))
* **sheet:** stay open when an external button is clicked again [#976](https://github.com/TEDI-Design-System/angular/issues/976) ([#979](https://github.com/TEDI-Design-System/angular/issues/979)) ([2e18235](https://github.com/TEDI-Design-System/angular/commit/2e18235daa5321ec444efd9b84c18a4ceee14a88))

# [10.1.0-rc.7](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.6...angular-10.1.0-rc.7) (2026-12-15)


### Bug Fixes

* **tooltip:** stop marking router links in the trigger as buttons [#1001](https://github.com/TEDI-Design-System/angular/issues/1001) ([#1008](https://github.com/TEDI-Design-System/angular/issues/1008)) ([951cd7f](https://github.com/TEDI-Design-System/angular/commit/951cd7faf24db993632c0bd5d338536e1cd97177))

# [10.1.0-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.5...angular-10.1.0-rc.6) (2026-12-14)


### Features

* **form:** let form controls take external aria-describedby ids [#938](https://github.com/TEDI-Design-System/angular/issues/938) ([#984](https://github.com/TEDI-Design-System/angular/issues/984)) ([c23eb20](https://github.com/TEDI-Design-System/angular/commit/c23eb200c611b4df1908aa56f12d38f84adb6187))

# [10.1.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.4...angular-10.1.0-rc.5) (2026-12-14)


### Features

* **spinner:** support all figma sizes [#884](https://github.com/TEDI-Design-System/angular/issues/884) ([#989](https://github.com/TEDI-Design-System/angular/issues/989)) ([41439b1](https://github.com/TEDI-Design-System/angular/commit/41439b10d337666b248340205816f1ffcdecc5bd))

# [10.1.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.3...angular-10.1.0-rc.4) (2026-12-10)


### Bug Fixes

* **checkbox:** draw tick and dash with css mask instead of icon font [#992](https://github.com/TEDI-Design-System/angular/issues/992) ([#999](https://github.com/TEDI-Design-System/angular/issues/999)) ([f20d92f](https://github.com/TEDI-Design-System/angular/commit/f20d92f60e98473b2198634b5ea9f43e4b67930f))
* **radio-group:** enter managed mode when [(value)] starts as null [#985](https://github.com/TEDI-Design-System/angular/issues/985) ([#987](https://github.com/TEDI-Design-System/angular/issues/987)) ([4fbdf57](https://github.com/TEDI-Design-System/angular/commit/4fbdf57fe19b912dcf477f4f37364eff21d0fa4c))

# [10.1.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.2...angular-10.1.0-rc.3) (2026-12-09)


### Features

* **card,icon,pagination,horizontal-stepper:** deprecate background for backgroundColor [#950](https://github.com/TEDI-Design-System/angular/issues/950) ([#951](https://github.com/TEDI-Design-System/angular/issues/951)) ([7e34da5](https://github.com/TEDI-Design-System/angular/commit/7e34da59d360af1f4a3400da20c89c2e8902d4a0))

# [10.1.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-10.1.0-rc.1...angular-10.1.0-rc.2) (2026-12-09)


### Features

* **table-of-contents:** add scroll-spy helper for the active item [#963](https://github.com/TEDI-Design-System/angular/issues/963) ([#971](https://github.com/TEDI-Design-System/angular/issues/971)) ([9911a65](https://github.com/TEDI-Design-System/angular/commit/9911a6515fd0bba3a15661e59054174250c86dae))

# [10.1.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0...angular-10.1.0-rc.1) (2026-11-30)


### Features

* **collapse-button:** add expandDirection input [#932](https://github.com/TEDI-Design-System/angular/issues/932) ([d8f0fd9](https://github.com/TEDI-Design-System/angular/commit/d8f0fd9e74982924e4560cf4a805c1f420bbc550))

# [10.0.0](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0...angular-10.0.0) (2026-11-26)


### Bug Fixes

* **accordion, table, collapse:** stop collapsed content from adding empty space below the page [#836](https://github.com/TEDI-Design-System/angular/issues/836) ([#852](https://github.com/TEDI-Design-System/angular/issues/852)) ([9859d2c](https://github.com/TEDI-Design-System/angular/commit/9859d2c69a9d757a0d043767df343b8b4c4c3ccf))
* **alert:** keep close and action buttons outside the live region [#898](https://github.com/TEDI-Design-System/angular/issues/898) ([#910](https://github.com/TEDI-Design-System/angular/issues/910)) ([91302c1](https://github.com/TEDI-Design-System/angular/commit/91302c12d9930a86dc5a513272931ac2a4f6e7e3))
* **button:** upgrade core to 6.13.0 and align state tokens [#865](https://github.com/TEDI-Design-System/angular/issues/865) ([#877](https://github.com/TEDI-Design-System/angular/issues/877)) ([75d31e3](https://github.com/TEDI-Design-System/angular/commit/75d31e31d13a202dec9439ff26a2685051e7378c))
* **calendar:** shorten day labels and hide weekday headers [#895](https://github.com/TEDI-Design-System/angular/issues/895) ([#908](https://github.com/TEDI-Design-System/angular/issues/908)) ([34b05ed](https://github.com/TEDI-Design-System/angular/commit/34b05eda897a2e86ab28656a9a03e22725cf3f14))
* **carousel:** announce role once and shorten indicator labels [#888](https://github.com/TEDI-Design-System/angular/issues/888) ([#903](https://github.com/TEDI-Design-System/angular/issues/903)) ([e4c574b](https://github.com/TEDI-Design-System/angular/commit/e4c574b3dba8482ba15e8fff4bcfb4d79566e63d))
* **closing-button:** match hover transition to button and fade icon [#814](https://github.com/TEDI-Design-System/angular/issues/814) ([#870](https://github.com/TEDI-Design-System/angular/issues/870)) ([8acbc4f](https://github.com/TEDI-Design-System/angular/commit/8acbc4f689e66a7171b75ed5d5afa2f7ff746b84))
* **closing-button:** render label once as title or aria-label [#900](https://github.com/TEDI-Design-System/angular/issues/900) ([#912](https://github.com/TEDI-Design-System/angular/issues/912)) ([e023558](https://github.com/TEDI-Design-System/angular/commit/e023558c85901e11ec7c77b3f76d22a9e6eca2fb))
* **date-field, time-field:** use viewport globals in MobileModal stories [#756](https://github.com/TEDI-Design-System/angular/issues/756) ([#864](https://github.com/TEDI-Design-System/angular/issues/864)) ([257074c](https://github.com/TEDI-Design-System/angular/commit/257074c60238474bd0df2c4729ffdcd71db93709))
* **dropdown:** keep the list reset ahead of host page list styles [#780](https://github.com/TEDI-Design-System/angular/issues/780) ([#853](https://github.com/TEDI-Design-System/angular/issues/853)) ([90d3422](https://github.com/TEDI-Design-System/angular/commit/90d342282ea3a92e44d1eb700259041613562709))
* **feedback-text:** fall back to defaults when type or position is undefined [#848](https://github.com/TEDI-Design-System/angular/issues/848) ([#849](https://github.com/TEDI-Design-System/angular/issues/849)) ([3a9829a](https://github.com/TEDI-Design-System/angular/commit/3a9829ae4e8aad0d55d70bd4622a36b7a86a5097))
* **feedback-text:** use polite live region for valid and error texts [#901](https://github.com/TEDI-Design-System/angular/issues/901) ([#923](https://github.com/TEDI-Design-System/angular/issues/923)) ([3d3027b](https://github.com/TEDI-Design-System/angular/commit/3d3027b2c6a4c6efc73391fd611644024e514058))
* **file-dropzone:** add type button to dropzone [#66](https://github.com/TEDI-Design-System/angular/issues/66) ([ea42edb](https://github.com/TEDI-Design-System/angular/commit/ea42edb8bc011bcdbf48316da35b5126f359326c))
* **inline-edit:** leave Enter to buttons, textareas and selects in the editor [#942](https://github.com/TEDI-Design-System/angular/issues/942) ([#943](https://github.com/TEDI-Design-System/angular/issues/943)) ([887f8b4](https://github.com/TEDI-Design-System/angular/commit/887f8b421096ad5e13ecfe8a4946659b1592d126))
* **label:** announce required state once [#889](https://github.com/TEDI-Design-System/angular/issues/889) ([#902](https://github.com/TEDI-Design-System/angular/issues/902)) ([8fd009c](https://github.com/TEDI-Design-System/angular/commit/8fd009c809a589100a6f883750d334340dbd966c))
* **number-field:** shorten number field, toast and dropzone announcements [#896](https://github.com/TEDI-Design-System/angular/issues/896) ([#909](https://github.com/TEDI-Design-System/angular/issues/909)) ([301d6e4](https://github.com/TEDI-Design-System/angular/commit/301d6e4d9bc2d88eddc72591bb881382f9b93f2e))
* **overlay:** keep the overlay container above cdk's own z-index rule [#781](https://github.com/TEDI-Design-System/angular/issues/781) ([#859](https://github.com/TEDI-Design-System/angular/issues/859)) ([9d690eb](https://github.com/TEDI-Design-System/angular/commit/9d690ebfe24133677e520ca0ac11e25667a2da6c))
* **pagination:** shorten page labels and drop current page text [#892](https://github.com/TEDI-Design-System/angular/issues/892) ([#906](https://github.com/TEDI-Design-System/angular/issues/906)) ([c172464](https://github.com/TEDI-Design-System/angular/commit/c172464fd149328a19ed122b8c9d723326154997))
* **progress-bar:** hide visible value from screen readers [#890](https://github.com/TEDI-Design-System/angular/issues/890) ([#904](https://github.com/TEDI-Design-System/angular/issues/904)) ([04cabc2](https://github.com/TEDI-Design-System/angular/commit/04cabc2c99ef38fd749c68c24078d0cc5d5fcfbd))
* **rating:** clear hover preview when rating stops being interactive [#330](https://github.com/TEDI-Design-System/angular/issues/330) ([#880](https://github.com/TEDI-Design-System/angular/issues/880)) ([5389886](https://github.com/TEDI-Design-System/angular/commit/53898865b1104f4e534761dd521465ecf45e22f5))
* **scroll-fade:** recompute fade when content changes [#924](https://github.com/TEDI-Design-System/angular/issues/924) ([#929](https://github.com/TEDI-Design-System/angular/issues/929)) ([c4d5259](https://github.com/TEDI-Design-System/angular/commit/c4d5259f132b66d8bb1c2368e112a2be14e7a609))
* **search:** add autocomplete design review fixes [#727](https://github.com/TEDI-Design-System/angular/issues/727) ([#777](https://github.com/TEDI-Design-System/angular/issues/777)) ([1e07b9d](https://github.com/TEDI-Design-System/angular/commit/1e07b9d8a584933802218e6761cceb04c39def10))
* **search:** leave search landmark unnamed by default [#891](https://github.com/TEDI-Design-System/angular/issues/891) ([#905](https://github.com/TEDI-Design-System/angular/issues/905)) ([df20031](https://github.com/TEDI-Design-System/angular/commit/df200319c7064725f12dc2e42ab939aff5bf2441))
* **select:** accept external aria-describedby ids via setDescribedBy [#885](https://github.com/TEDI-Design-System/angular/issues/885) ([#921](https://github.com/TEDI-Design-System/angular/issues/921)) ([cd13fc6](https://github.com/TEDI-Design-System/angular/commit/cd13fc6ec404a5c9d58e26f5a0b765f04e9065e4))
* **select:** expose disabled state to assistive technology [#839](https://github.com/TEDI-Design-System/angular/issues/839) ([#855](https://github.com/TEDI-Design-System/angular/issues/855)) ([63c5cb9](https://github.com/TEDI-Design-System/angular/commit/63c5cb9dfa317ba34e53c015b8d5763046fc0463))
* **select:** expose option groups to assistive technology [#854](https://github.com/TEDI-Design-System/angular/issues/854) ([#856](https://github.com/TEDI-Design-System/angular/issues/856)) ([c088fcb](https://github.com/TEDI-Design-System/angular/commit/c088fcbac7ed0552427ce7c7397438022118aad6))
* **select:** keep focus on the clicked element when the dropdown closes [#860](https://github.com/TEDI-Design-System/angular/issues/860) ([#869](https://github.com/TEDI-Design-System/angular/issues/869)) ([6a8d578](https://github.com/TEDI-Design-System/angular/commit/6a8d578b77e672fb565c3ed775fa94031828ce4e))
* **sidenav:** trap focus and close on Escape in the open mobile menu [#916](https://github.com/TEDI-Design-System/angular/issues/916) ([#917](https://github.com/TEDI-Design-System/angular/issues/917)) ([33c2c2b](https://github.com/TEDI-Design-System/angular/commit/33c2c2bdc7118e729a1e975ccc8f8f7b69690656))
* **status-badge:** set vertical-align top on badge to drop baseline offset [#875](https://github.com/TEDI-Design-System/angular/issues/875) ([#930](https://github.com/TEDI-Design-System/angular/issues/930)) ([5908609](https://github.com/TEDI-Design-System/angular/commit/59086090044453c9897a9be288615a14857b9811))
* **table:** keep control labels stable and name headers by text [#893](https://github.com/TEDI-Design-System/angular/issues/893) [#894](https://github.com/TEDI-Design-System/angular/issues/894) ([#907](https://github.com/TEDI-Design-System/angular/issues/907)) ([4f4dece](https://github.com/TEDI-Design-System/angular/commit/4f4dece387a3351a2467f5614d1a0924a1aff890))
* **table:** scope modifier styles to their own table [#731](https://github.com/TEDI-Design-System/angular/issues/731) ([#832](https://github.com/TEDI-Design-System/angular/issues/832)) ([2368eae](https://github.com/TEDI-Design-System/angular/commit/2368eaecd833e602c0846ce2883f3270b372c74b))
* **table:** stop non-interactive rows cancelling link and checkbox clicks [#835](https://github.com/TEDI-Design-System/angular/issues/835) ([#850](https://github.com/TEDI-Design-System/angular/issues/850)) ([f69bc27](https://github.com/TEDI-Design-System/angular/commit/f69bc275d4cace0054ed3389f4efe0f5cf384f7b))
* **tabs:** follow the link when an anchor tab is chosen from the overflow dropdown [#754](https://github.com/TEDI-Design-System/angular/issues/754) ([#851](https://github.com/TEDI-Design-System/angular/issues/851)) ([b72767d](https://github.com/TEDI-Design-System/angular/commit/b72767d5809fd59228c873de353ea06e57b66c62))
* **time-field:** keep scroll picker open while scrolling with closeOnSelect [#812](https://github.com/TEDI-Design-System/angular/issues/812) ([#826](https://github.com/TEDI-Design-System/angular/issues/826)) ([48efc6f](https://github.com/TEDI-Design-System/angular/commit/48efc6f3a29543a25e6ee6b4f4fa2fe567e4c101))
* **time-field:** link form-field feedback to the input and add a name input [#801](https://github.com/TEDI-Design-System/angular/issues/801) ([#858](https://github.com/TEDI-Design-System/angular/issues/858)) ([befe1f7](https://github.com/TEDI-Design-System/angular/commit/befe1f7ffb908e9097095ba128f7ab06625c5b7a))
* **timeline:** collapse empty title, description and content slots [#735](https://github.com/TEDI-Design-System/angular/issues/735) ([#831](https://github.com/TEDI-Design-System/angular/issues/831)) ([6e7ad24](https://github.com/TEDI-Design-System/angular/commit/6e7ad244374b94ad652d5cee1c530cfea7a73bbb))
* **vertical-spacing:** keep host inline styles and react to input changes [#843](https://github.com/TEDI-Design-System/angular/issues/843) ([#845](https://github.com/TEDI-Design-System/angular/issues/845)) ([3cc5903](https://github.com/TEDI-Design-System/angular/commit/3cc5903c07b58409e1c1383a82389e477df87ad8))


### Features

* **button:** add extra-small size for icon-only buttons [#785](https://github.com/TEDI-Design-System/angular/issues/785) ([#871](https://github.com/TEDI-Design-System/angular/issues/871)) ([380f35c](https://github.com/TEDI-Design-System/angular/commit/380f35c595ee8ee7c29790302b97b7c8ed6fcd8d))
* **calendar,date-field:** support full-width modal calendar [#505](https://github.com/TEDI-Design-System/angular/issues/505) ([#744](https://github.com/TEDI-Design-System/angular/issues/744)) ([feb552b](https://github.com/TEDI-Design-System/angular/commit/feb552b15dd8e2942b8afe0aa1aae17ac5d1131a))
* **file-dropzone:** add new TEDI-Ready component [#588](https://github.com/TEDI-Design-System/angular/issues/588) ([#697](https://github.com/TEDI-Design-System/angular/issues/697)) ([5ead106](https://github.com/TEDI-Design-System/angular/commit/5ead10682b090cc24ce0deb496dbafca197551e2))
* **file-upload:** add new TEDI-Ready component [#752](https://github.com/TEDI-Design-System/angular/issues/752) ([#757](https://github.com/TEDI-Design-System/angular/issues/757)) ([5df412b](https://github.com/TEDI-Design-System/angular/commit/5df412b1321c3b3b03c4b635556e8f35fecc8522))
* **form-field, modal:** deprecate community FormField and Modal [#792](https://github.com/TEDI-Design-System/angular/issues/792) ([#847](https://github.com/TEDI-Design-System/angular/issues/847)) ([0aa3136](https://github.com/TEDI-Design-System/angular/commit/0aa3136092221c6ac05c57e96d5e6008214cc82c))
* **inline-edit:** new TEDI-Ready component [#650](https://github.com/TEDI-Design-System/angular/issues/650) ([#666](https://github.com/TEDI-Design-System/angular/issues/666)) ([22a1f18](https://github.com/TEDI-Design-System/angular/commit/22a1f18b69238f6590fd3e0ae9efc93d3f0cb48f))
* **popover,tooltip:** add hover delay and popover hover mode [#879](https://github.com/TEDI-Design-System/angular/issues/879) ([#918](https://github.com/TEDI-Design-System/angular/issues/918)) ([c1baeb9](https://github.com/TEDI-Design-System/angular/commit/c1baeb938bf28ea49e803cd511b844f51e7eb4f7))
* **popover:** add padding input to Popover content [#838](https://github.com/TEDI-Design-System/angular/issues/838) ([#840](https://github.com/TEDI-Design-System/angular/issues/840)) ([266f092](https://github.com/TEDI-Design-System/angular/commit/266f0929ce9a34108dd4c5112a37bd200c80775b))
* **process-timeline:** add community process timeline [#868](https://github.com/TEDI-Design-System/angular/issues/868) ([#874](https://github.com/TEDI-Design-System/angular/issues/874)) ([637c12d](https://github.com/TEDI-Design-System/angular/commit/637c12da49a1e7cfebd7ddf699c49beaca6c9bb6))
* **rating:** new TEDI-ready component [#330](https://github.com/TEDI-Design-System/angular/issues/330) ([#773](https://github.com/TEDI-Design-System/angular/issues/773)) ([342f82e](https://github.com/TEDI-Design-System/angular/commit/342f82e7193499185c0e227d20d45a79a9aee9a9))
* **sheet:** new TEDI-Ready component [#530](https://github.com/TEDI-Design-System/angular/issues/530) ([#830](https://github.com/TEDI-Design-System/angular/issues/830)) ([9f20ed7](https://github.com/TEDI-Design-System/angular/commit/9f20ed760c0de31688cc05cb5e890cb3ec0fd567))
* **skills:** add tedi-angular-migrate consumer skill [#925](https://github.com/TEDI-Design-System/angular/issues/925) ([#927](https://github.com/TEDI-Design-System/angular/issues/927)) ([9528b1c](https://github.com/TEDI-Design-System/angular/commit/9528b1c04579cc3e4ee4078113a9f428b942e1cd))
* **skip-links:** add new TEDI-Ready component [#806](https://github.com/TEDI-Design-System/angular/issues/806) ([#873](https://github.com/TEDI-Design-System/angular/issues/873)) ([878f92c](https://github.com/TEDI-Design-System/angular/commit/878f92c5a694cfcd835a5361cd9ea88e0bd8c184))
* **table-card:** new TEDI-Ready component [#529](https://github.com/TEDI-Design-System/angular/issues/529) ([#685](https://github.com/TEDI-Design-System/angular/issues/685)) ([ea20cec](https://github.com/TEDI-Design-System/angular/commit/ea20cec7190cceaf964e8713c7899db28bad5f8b))
* **table-of-contents:** rename bordered input to divided [#842](https://github.com/TEDI-Design-System/angular/issues/842) ([#844](https://github.com/TEDI-Design-System/angular/issues/844)) ([22aa663](https://github.com/TEDI-Design-System/angular/commit/22aa6630db7fd0d835aeeebb4afcb332384105af))
* **table-of-contents:** scroll whole sticky card [#758](https://github.com/TEDI-Design-System/angular/issues/758) ([#763](https://github.com/TEDI-Design-System/angular/issues/763)) ([2d08b47](https://github.com/TEDI-Design-System/angular/commit/2d08b476df2add14f03756d3385473dce726bdde))
* **table:** add a cancel action and configurable filter footer actions [#787](https://github.com/TEDI-Design-System/angular/issues/787) ([#863](https://github.com/TEDI-Design-System/angular/issues/863)) ([9fe8b4c](https://github.com/TEDI-Design-System/angular/commit/9fe8b4c7d99dbdb49e270cab2ebe31e94882bceb))
* **table:** add row header column option [#876](https://github.com/TEDI-Design-System/angular/issues/876) ([#913](https://github.com/TEDI-Design-System/angular/issues/913)) ([4625ecb](https://github.com/TEDI-Design-System/angular/commit/4625ecb40571a0d8394fc84c6fa09061c107de35))
* **table:** keep the sort button when a sortable column has a custom header [#817](https://github.com/TEDI-Design-System/angular/issues/817) ([#861](https://github.com/TEDI-Design-System/angular/issues/861)) ([81c58bf](https://github.com/TEDI-Design-System/angular/commit/81c58bf99b7eb8e4adb60bbacd2f9937921005f4))


### BREAKING CHANGES

* **table-of-contents:** `bordered` on tedi-table-of-contents and
tedi-table-of-contents-collapsible is renamed to `divided`, and the
`tedi-table-of-contents--bordered` class to `tedi-table-of-contents--divided`.

# [10.0.0-rc.35](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.34...angular-10.0.0-rc.35) (2026-11-26)


### Features

* **skills:** add tedi-angular-migrate consumer skill [#925](https://github.com/TEDI-Design-System/angular/issues/925) ([#927](https://github.com/TEDI-Design-System/angular/issues/927)) ([9528b1c](https://github.com/TEDI-Design-System/angular/commit/9528b1c04579cc3e4ee4078113a9f428b942e1cd))

# [10.0.0-rc.34](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.33...angular-10.0.0-rc.34) (2026-11-25)


### Features

* **table-card:** new TEDI-Ready component [#529](https://github.com/TEDI-Design-System/angular/issues/529) ([#685](https://github.com/TEDI-Design-System/angular/issues/685)) ([ea20cec](https://github.com/TEDI-Design-System/angular/commit/ea20cec7190cceaf964e8713c7899db28bad5f8b))

# [10.0.0-rc.33](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.32...angular-10.0.0-rc.33) (2026-11-25)


### Features

* **file-dropzone:** add new TEDI-Ready component [#588](https://github.com/TEDI-Design-System/angular/issues/588) ([#697](https://github.com/TEDI-Design-System/angular/issues/697)) ([5ead106](https://github.com/TEDI-Design-System/angular/commit/5ead10682b090cc24ce0deb496dbafca197551e2))

# [10.0.0-rc.32](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.31...angular-10.0.0-rc.32) (2026-11-25)


### Features

* **skip-links:** add new TEDI-Ready component [#806](https://github.com/TEDI-Design-System/angular/issues/806) ([#873](https://github.com/TEDI-Design-System/angular/issues/873)) ([878f92c](https://github.com/TEDI-Design-System/angular/commit/878f92c5a694cfcd835a5361cd9ea88e0bd8c184))

# [10.0.0-rc.31](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.30...angular-10.0.0-rc.31) (2026-11-25)


### Bug Fixes

* **inline-edit:** leave Enter to buttons, textareas and selects in the editor [#942](https://github.com/TEDI-Design-System/angular/issues/942) ([#943](https://github.com/TEDI-Design-System/angular/issues/943)) ([887f8b4](https://github.com/TEDI-Design-System/angular/commit/887f8b421096ad5e13ecfe8a4946659b1592d126))

# [10.0.0-rc.30](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.29...angular-10.0.0-rc.30) (2026-11-25)


### Features

* **sheet:** new TEDI-Ready component [#530](https://github.com/TEDI-Design-System/angular/issues/530) ([#830](https://github.com/TEDI-Design-System/angular/issues/830)) ([9f20ed7](https://github.com/TEDI-Design-System/angular/commit/9f20ed760c0de31688cc05cb5e890cb3ec0fd567))

# [10.0.0-rc.29](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.28...angular-10.0.0-rc.29) (2026-11-25)


### Features

* **table-of-contents:** scroll whole sticky card [#758](https://github.com/TEDI-Design-System/angular/issues/758) ([#763](https://github.com/TEDI-Design-System/angular/issues/763)) ([2d08b47](https://github.com/TEDI-Design-System/angular/commit/2d08b476df2add14f03756d3385473dce726bdde))

# [10.0.0-rc.28](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.27...angular-10.0.0-rc.28) (2026-11-23)


### Features

* **inline-edit:** new TEDI-Ready component [#650](https://github.com/TEDI-Design-System/angular/issues/650) ([#666](https://github.com/TEDI-Design-System/angular/issues/666)) ([22a1f18](https://github.com/TEDI-Design-System/angular/commit/22a1f18b69238f6590fd3e0ae9efc93d3f0cb48f))

# [10.0.0-rc.27](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.26...angular-10.0.0-rc.27) (2026-11-19)


### Bug Fixes

* **status-badge:** set vertical-align top on badge to drop baseline offset [#875](https://github.com/TEDI-Design-System/angular/issues/875) ([#930](https://github.com/TEDI-Design-System/angular/issues/930)) ([5908609](https://github.com/TEDI-Design-System/angular/commit/59086090044453c9897a9be288615a14857b9811))

# [10.0.0-rc.26](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.25...angular-10.0.0-rc.26) (2026-11-19)


### Bug Fixes

* **scroll-fade:** recompute fade when content changes [#924](https://github.com/TEDI-Design-System/angular/issues/924) ([#929](https://github.com/TEDI-Design-System/angular/issues/929)) ([c4d5259](https://github.com/TEDI-Design-System/angular/commit/c4d5259f132b66d8bb1c2368e112a2be14e7a609))
* **sidenav:** trap focus and close on Escape in the open mobile menu [#916](https://github.com/TEDI-Design-System/angular/issues/916) ([#917](https://github.com/TEDI-Design-System/angular/issues/917)) ([33c2c2b](https://github.com/TEDI-Design-System/angular/commit/33c2c2bdc7118e729a1e975ccc8f8f7b69690656))

# [10.0.0-rc.25](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.24...angular-10.0.0-rc.25) (2026-11-18)


### Features

* **button:** add extra-small size for icon-only buttons [#785](https://github.com/TEDI-Design-System/angular/issues/785) ([#871](https://github.com/TEDI-Design-System/angular/issues/871)) ([380f35c](https://github.com/TEDI-Design-System/angular/commit/380f35c595ee8ee7c29790302b97b7c8ed6fcd8d))

# [10.0.0-rc.24](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.23...angular-10.0.0-rc.24) (2026-11-18)


### Features

* **popover,tooltip:** add hover delay and popover hover mode [#879](https://github.com/TEDI-Design-System/angular/issues/879) ([#918](https://github.com/TEDI-Design-System/angular/issues/918)) ([c1baeb9](https://github.com/TEDI-Design-System/angular/commit/c1baeb938bf28ea49e803cd511b844f51e7eb4f7))

# [10.0.0-rc.23](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.22...angular-10.0.0-rc.23) (2026-11-18)


### Bug Fixes

* **feedback-text:** use polite live region for valid and error texts [#901](https://github.com/TEDI-Design-System/angular/issues/901) ([#923](https://github.com/TEDI-Design-System/angular/issues/923)) ([3d3027b](https://github.com/TEDI-Design-System/angular/commit/3d3027b2c6a4c6efc73391fd611644024e514058))
* **select:** accept external aria-describedby ids via setDescribedBy [#885](https://github.com/TEDI-Design-System/angular/issues/885) ([#921](https://github.com/TEDI-Design-System/angular/issues/921)) ([cd13fc6](https://github.com/TEDI-Design-System/angular/commit/cd13fc6ec404a5c9d58e26f5a0b765f04e9065e4))

# [10.0.0-rc.22](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.21...angular-10.0.0-rc.22) (2026-11-18)


### Bug Fixes

* **select:** expose option groups to assistive technology [#854](https://github.com/TEDI-Design-System/angular/issues/854) ([#856](https://github.com/TEDI-Design-System/angular/issues/856)) ([c088fcb](https://github.com/TEDI-Design-System/angular/commit/c088fcbac7ed0552427ce7c7397438022118aad6))

# [10.0.0-rc.21](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.20...angular-10.0.0-rc.21) (2026-11-17)


### Bug Fixes

* **calendar:** shorten day labels and hide weekday headers [#895](https://github.com/TEDI-Design-System/angular/issues/895) ([#908](https://github.com/TEDI-Design-System/angular/issues/908)) ([34b05ed](https://github.com/TEDI-Design-System/angular/commit/34b05eda897a2e86ab28656a9a03e22725cf3f14))

# [10.0.0-rc.20](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.19...angular-10.0.0-rc.20) (2026-11-17)


### Features

* **file-upload:** add new TEDI-Ready component [#752](https://github.com/TEDI-Design-System/angular/issues/752) ([#757](https://github.com/TEDI-Design-System/angular/issues/757)) ([5df412b](https://github.com/TEDI-Design-System/angular/commit/5df412b1321c3b3b03c4b635556e8f35fecc8522))

# [10.0.0-rc.19](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.18...angular-10.0.0-rc.19) (2026-11-17)


### Bug Fixes

* **button:** upgrade core to 6.13.0 and align state tokens [#865](https://github.com/TEDI-Design-System/angular/issues/865) ([#877](https://github.com/TEDI-Design-System/angular/issues/877)) ([75d31e3](https://github.com/TEDI-Design-System/angular/commit/75d31e31d13a202dec9439ff26a2685051e7378c))

# [10.0.0-rc.18](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.17...angular-10.0.0-rc.18) (2026-11-17)


### Bug Fixes

* **closing-button:** render label once as title or aria-label [#900](https://github.com/TEDI-Design-System/angular/issues/900) ([#912](https://github.com/TEDI-Design-System/angular/issues/912)) ([e023558](https://github.com/TEDI-Design-System/angular/commit/e023558c85901e11ec7c77b3f76d22a9e6eca2fb))
* **label:** announce required state once [#889](https://github.com/TEDI-Design-System/angular/issues/889) ([#902](https://github.com/TEDI-Design-System/angular/issues/902)) ([8fd009c](https://github.com/TEDI-Design-System/angular/commit/8fd009c809a589100a6f883750d334340dbd966c))
* **table:** keep control labels stable and name headers by text [#893](https://github.com/TEDI-Design-System/angular/issues/893) [#894](https://github.com/TEDI-Design-System/angular/issues/894) ([#907](https://github.com/TEDI-Design-System/angular/issues/907)) ([4f4dece](https://github.com/TEDI-Design-System/angular/commit/4f4dece387a3351a2467f5614d1a0924a1aff890))

# [10.0.0-rc.17](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.16...angular-10.0.0-rc.17) (2026-11-17)


### Bug Fixes

* **alert:** keep close and action buttons outside the live region [#898](https://github.com/TEDI-Design-System/angular/issues/898) ([#910](https://github.com/TEDI-Design-System/angular/issues/910)) ([91302c1](https://github.com/TEDI-Design-System/angular/commit/91302c12d9930a86dc5a513272931ac2a4f6e7e3))
* **carousel:** announce role once and shorten indicator labels [#888](https://github.com/TEDI-Design-System/angular/issues/888) ([#903](https://github.com/TEDI-Design-System/angular/issues/903)) ([e4c574b](https://github.com/TEDI-Design-System/angular/commit/e4c574b3dba8482ba15e8fff4bcfb4d79566e63d))


### Features

* **table:** add row header column option [#876](https://github.com/TEDI-Design-System/angular/issues/876) ([#913](https://github.com/TEDI-Design-System/angular/issues/913)) ([4625ecb](https://github.com/TEDI-Design-System/angular/commit/4625ecb40571a0d8394fc84c6fa09061c107de35))

# [10.0.0-rc.16](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.15...angular-10.0.0-rc.16) (2026-11-17)


### Bug Fixes

* **number-field:** shorten number field, toast and dropzone announcements [#896](https://github.com/TEDI-Design-System/angular/issues/896) ([#909](https://github.com/TEDI-Design-System/angular/issues/909)) ([301d6e4](https://github.com/TEDI-Design-System/angular/commit/301d6e4d9bc2d88eddc72591bb881382f9b93f2e))

# [10.0.0-rc.15](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.14...angular-10.0.0-rc.15) (2026-11-17)


### Bug Fixes

* **pagination:** shorten page labels and drop current page text [#892](https://github.com/TEDI-Design-System/angular/issues/892) ([#906](https://github.com/TEDI-Design-System/angular/issues/906)) ([c172464](https://github.com/TEDI-Design-System/angular/commit/c172464fd149328a19ed122b8c9d723326154997))
* **progress-bar:** hide visible value from screen readers [#890](https://github.com/TEDI-Design-System/angular/issues/890) ([#904](https://github.com/TEDI-Design-System/angular/issues/904)) ([04cabc2](https://github.com/TEDI-Design-System/angular/commit/04cabc2c99ef38fd749c68c24078d0cc5d5fcfbd))
* **search:** leave search landmark unnamed by default [#891](https://github.com/TEDI-Design-System/angular/issues/891) ([#905](https://github.com/TEDI-Design-System/angular/issues/905)) ([df20031](https://github.com/TEDI-Design-System/angular/commit/df200319c7064725f12dc2e42ab939aff5bf2441))

# [10.0.0-rc.14](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.13...angular-10.0.0-rc.14) (2026-11-16)


### Bug Fixes

* **rating:** clear hover preview when rating stops being interactive [#330](https://github.com/TEDI-Design-System/angular/issues/330) ([#880](https://github.com/TEDI-Design-System/angular/issues/880)) ([5389886](https://github.com/TEDI-Design-System/angular/commit/53898865b1104f4e534761dd521465ecf45e22f5))


### Features

* **rating:** new TEDI-ready component [#330](https://github.com/TEDI-Design-System/angular/issues/330) ([#773](https://github.com/TEDI-Design-System/angular/issues/773)) ([342f82e](https://github.com/TEDI-Design-System/angular/commit/342f82e7193499185c0e227d20d45a79a9aee9a9))

# [10.0.0-rc.13](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.12...angular-10.0.0-rc.13) (2026-11-16)


### Bug Fixes

* **select:** keep focus on the clicked element when the dropdown closes [#860](https://github.com/TEDI-Design-System/angular/issues/860) ([#869](https://github.com/TEDI-Design-System/angular/issues/869)) ([6a8d578](https://github.com/TEDI-Design-System/angular/commit/6a8d578b77e672fb565c3ed775fa94031828ce4e))

# [10.0.0-rc.12](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.11...angular-10.0.0-rc.12) (2026-11-16)


### Bug Fixes

* **file-dropzone:** add type button to dropzone [#66](https://github.com/TEDI-Design-System/angular/issues/66) ([ea42edb](https://github.com/TEDI-Design-System/angular/commit/ea42edb8bc011bcdbf48316da35b5126f359326c))

# [10.0.0-rc.11](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.10...angular-10.0.0-rc.11) (2026-11-13)


### Features

* **process-timeline:** add community process timeline [#868](https://github.com/TEDI-Design-System/angular/issues/868) ([#874](https://github.com/TEDI-Design-System/angular/issues/874)) ([637c12d](https://github.com/TEDI-Design-System/angular/commit/637c12da49a1e7cfebd7ddf699c49beaca6c9bb6))

# [10.0.0-rc.10](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.9...angular-10.0.0-rc.10) (2026-11-13)


### Bug Fixes

* **closing-button:** match hover transition to button and fade icon [#814](https://github.com/TEDI-Design-System/angular/issues/814) ([#870](https://github.com/TEDI-Design-System/angular/issues/870)) ([8acbc4f](https://github.com/TEDI-Design-System/angular/commit/8acbc4f689e66a7171b75ed5d5afa2f7ff746b84))

# [10.0.0-rc.9](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.8...angular-10.0.0-rc.9) (2026-11-11)


### Bug Fixes

* **date-field, time-field:** use viewport globals in MobileModal stories [#756](https://github.com/TEDI-Design-System/angular/issues/756) ([#864](https://github.com/TEDI-Design-System/angular/issues/864)) ([257074c](https://github.com/TEDI-Design-System/angular/commit/257074c60238474bd0df2c4729ffdcd71db93709))


### Features

* **table:** add a cancel action and configurable filter footer actions [#787](https://github.com/TEDI-Design-System/angular/issues/787) ([#863](https://github.com/TEDI-Design-System/angular/issues/863)) ([9fe8b4c](https://github.com/TEDI-Design-System/angular/commit/9fe8b4c7d99dbdb49e270cab2ebe31e94882bceb))
* **table:** keep the sort button when a sortable column has a custom header [#817](https://github.com/TEDI-Design-System/angular/issues/817) ([#861](https://github.com/TEDI-Design-System/angular/issues/861)) ([81c58bf](https://github.com/TEDI-Design-System/angular/commit/81c58bf99b7eb8e4adb60bbacd2f9937921005f4))

# [10.0.0-rc.8](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.7...angular-10.0.0-rc.8) (2026-11-10)


### Bug Fixes

* **select:** expose disabled state to assistive technology [#839](https://github.com/TEDI-Design-System/angular/issues/839) ([#855](https://github.com/TEDI-Design-System/angular/issues/855)) ([63c5cb9](https://github.com/TEDI-Design-System/angular/commit/63c5cb9dfa317ba34e53c015b8d5763046fc0463))

# [10.0.0-rc.7](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.6...angular-10.0.0-rc.7) (2026-11-10)


### Bug Fixes

* **dropdown:** keep the list reset ahead of host page list styles [#780](https://github.com/TEDI-Design-System/angular/issues/780) ([#853](https://github.com/TEDI-Design-System/angular/issues/853)) ([90d3422](https://github.com/TEDI-Design-System/angular/commit/90d342282ea3a92e44d1eb700259041613562709))

# [10.0.0-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.5...angular-10.0.0-rc.6) (2026-11-10)


### Bug Fixes

* **overlay:** keep the overlay container above cdk's own z-index rule [#781](https://github.com/TEDI-Design-System/angular/issues/781) ([#859](https://github.com/TEDI-Design-System/angular/issues/859)) ([9d690eb](https://github.com/TEDI-Design-System/angular/commit/9d690ebfe24133677e520ca0ac11e25667a2da6c))

# [10.0.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.4...angular-10.0.0-rc.5) (2026-11-09)


### Bug Fixes

* **accordion, table, collapse:** stop collapsed content from adding empty space below the page [#836](https://github.com/TEDI-Design-System/angular/issues/836) ([#852](https://github.com/TEDI-Design-System/angular/issues/852)) ([9859d2c](https://github.com/TEDI-Design-System/angular/commit/9859d2c69a9d757a0d043767df343b8b4c4c3ccf))
* **table:** stop non-interactive rows cancelling link and checkbox clicks [#835](https://github.com/TEDI-Design-System/angular/issues/835) ([#850](https://github.com/TEDI-Design-System/angular/issues/850)) ([f69bc27](https://github.com/TEDI-Design-System/angular/commit/f69bc275d4cace0054ed3389f4efe0f5cf384f7b))
* **tabs:** follow the link when an anchor tab is chosen from the overflow dropdown [#754](https://github.com/TEDI-Design-System/angular/issues/754) ([#851](https://github.com/TEDI-Design-System/angular/issues/851)) ([b72767d](https://github.com/TEDI-Design-System/angular/commit/b72767d5809fd59228c873de353ea06e57b66c62))
* **time-field:** link form-field feedback to the input and add a name input [#801](https://github.com/TEDI-Design-System/angular/issues/801) ([#858](https://github.com/TEDI-Design-System/angular/issues/858)) ([befe1f7](https://github.com/TEDI-Design-System/angular/commit/befe1f7ffb908e9097095ba128f7ab06625c5b7a))

# [10.0.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.3...angular-10.0.0-rc.4) (2026-11-05)


### Features

* **calendar,date-field:** support full-width modal calendar [#505](https://github.com/TEDI-Design-System/angular/issues/505) ([#744](https://github.com/TEDI-Design-System/angular/issues/744)) ([feb552b](https://github.com/TEDI-Design-System/angular/commit/feb552b15dd8e2942b8afe0aa1aae17ac5d1131a))

# [10.0.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.2...angular-10.0.0-rc.3) (2026-11-05)


### Bug Fixes

* **feedback-text:** fall back to defaults when type or position is undefined [#848](https://github.com/TEDI-Design-System/angular/issues/848) ([#849](https://github.com/TEDI-Design-System/angular/issues/849)) ([3a9829a](https://github.com/TEDI-Design-System/angular/commit/3a9829ae4e8aad0d55d70bd4622a36b7a86a5097))

# [10.0.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-10.0.0-rc.1...angular-10.0.0-rc.2) (2026-11-05)


### Features

* **form-field, modal:** deprecate community FormField and Modal [#792](https://github.com/TEDI-Design-System/angular/issues/792) ([#847](https://github.com/TEDI-Design-System/angular/issues/847)) ([0aa3136](https://github.com/TEDI-Design-System/angular/commit/0aa3136092221c6ac05c57e96d5e6008214cc82c))

# [10.0.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-9.1.0-rc.2...angular-10.0.0-rc.1) (2026-11-05)


### Features

* **table-of-contents:** rename bordered input to divided [#842](https://github.com/TEDI-Design-System/angular/issues/842) ([#844](https://github.com/TEDI-Design-System/angular/issues/844)) ([22aa663](https://github.com/TEDI-Design-System/angular/commit/22aa6630db7fd0d835aeeebb4afcb332384105af))


### BREAKING CHANGES

* **table-of-contents:** `bordered` on tedi-table-of-contents and
tedi-table-of-contents-collapsible is renamed to `divided`, and the
`tedi-table-of-contents--bordered` class to `tedi-table-of-contents--divided`.

# [9.1.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-9.1.0-rc.1...angular-9.1.0-rc.2) (2026-11-05)


### Bug Fixes

* **vertical-spacing:** keep host inline styles and react to input changes [#843](https://github.com/TEDI-Design-System/angular/issues/843) ([#845](https://github.com/TEDI-Design-System/angular/issues/845)) ([3cc5903](https://github.com/TEDI-Design-System/angular/commit/3cc5903c07b58409e1c1383a82389e477df87ad8))

# [9.1.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.1-rc.3...angular-9.1.0-rc.1) (2026-11-04)


### Features

* **popover:** add padding input to Popover content [#838](https://github.com/TEDI-Design-System/angular/issues/838) ([#840](https://github.com/TEDI-Design-System/angular/issues/840)) ([266f092](https://github.com/TEDI-Design-System/angular/commit/266f0929ce9a34108dd4c5112a37bd200c80775b))

## [9.0.1-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.1-rc.2...angular-9.0.1-rc.3) (2026-11-04)


### Bug Fixes

* **table:** scope modifier styles to their own table [#731](https://github.com/TEDI-Design-System/angular/issues/731) ([#832](https://github.com/TEDI-Design-System/angular/issues/832)) ([2368eae](https://github.com/TEDI-Design-System/angular/commit/2368eaecd833e602c0846ce2883f3270b372c74b))

## [9.0.1-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.1-rc.1...angular-9.0.1-rc.2) (2026-11-04)


### Bug Fixes

* **time-field:** keep scroll picker open while scrolling with closeOnSelect [#812](https://github.com/TEDI-Design-System/angular/issues/812) ([#826](https://github.com/TEDI-Design-System/angular/issues/826)) ([48efc6f](https://github.com/TEDI-Design-System/angular/commit/48efc6f3a29543a25e6ee6b4f4fa2fe567e4c101))
* **timeline:** collapse empty title, description and content slots [#735](https://github.com/TEDI-Design-System/angular/issues/735) ([#831](https://github.com/TEDI-Design-System/angular/issues/831)) ([6e7ad24](https://github.com/TEDI-Design-System/angular/commit/6e7ad244374b94ad652d5cee1c530cfea7a73bbb))

## [9.0.1-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0...angular-9.0.1-rc.1) (2026-11-02)


### Bug Fixes

* **search:** add autocomplete design review fixes [#727](https://github.com/TEDI-Design-System/angular/issues/727) ([#777](https://github.com/TEDI-Design-System/angular/issues/777)) ([1e07b9d](https://github.com/TEDI-Design-System/angular/commit/1e07b9d8a584933802218e6761cceb04c39def10))

# [9.0.0](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.1...angular-9.0.0) (2026-10-29)


### Bug Fixes

* **date-field:** allow clearing the value in readOnly mode [#726](https://github.com/TEDI-Design-System/angular/issues/726) ([#728](https://github.com/TEDI-Design-System/angular/issues/728)) ([9eca712](https://github.com/TEDI-Design-System/angular/commit/9eca712e8f413e33b94134d2e5b80da8cbcacbc8))
* **dropdown:** keep checkbox trigger semantics and open on Enter [#669](https://github.com/TEDI-Design-System/angular/issues/669) ([#703](https://github.com/TEDI-Design-System/angular/issues/703)) ([5f7a52c](https://github.com/TEDI-Design-System/angular/commit/5f7a52c7c9d1f233af14aa2efb73d756f1e408c8))
* **modal:** let modals confirm before closing [#674](https://github.com/TEDI-Design-System/angular/issues/674) ([#709](https://github.com/TEDI-Design-System/angular/issues/709)) ([393e050](https://github.com/TEDI-Design-System/angular/commit/393e05048d2ac9eefd8984436cd8998efb81b52b))
* **modal:** support left and right footer content [#668](https://github.com/TEDI-Design-System/angular/issues/668) ([#711](https://github.com/TEDI-Design-System/angular/issues/711)) ([d0bd5da](https://github.com/TEDI-Design-System/angular/commit/d0bd5dade98ef910843c817353ad2e4c918b4377))
* **select:** remove core's focus outline from the trigger [#713](https://github.com/TEDI-Design-System/angular/issues/713) ([#724](https://github.com/TEDI-Design-System/angular/issues/724)) ([0c7ade0](https://github.com/TEDI-Design-System/angular/commit/0c7ade05ec110d9df59e696b59b773b40b1d1e9f))
* **table:** show custom pagination results in both paginators [#667](https://github.com/TEDI-Design-System/angular/issues/667) ([#720](https://github.com/TEDI-Design-System/angular/issues/720)) ([bdf68ea](https://github.com/TEDI-Design-System/angular/commit/bdf68eab049c5ef8e043e9f1bd3e1b32242dc38c))
* **time-picker:** correct item height and ignore engine-driven scrolls [#678](https://github.com/TEDI-Design-System/angular/issues/678) ([#681](https://github.com/TEDI-Design-System/angular/issues/681)) ([ee0d698](https://github.com/TEDI-Design-System/angular/commit/ee0d6983754a1180d0f8024da1c43bc92aedbb70))


### Code Refactoring

* **dropdown-item-value:** rename to OptionContent [#491](https://github.com/TEDI-Design-System/angular/issues/491) ([#741](https://github.com/TEDI-Design-System/angular/issues/741)) ([c6adb30](https://github.com/TEDI-Design-System/angular/commit/c6adb3039dd0a22cb003321be6a6886f6818b634))


### Features

* **carousel:** add floating buttons and bounded navigation [#528](https://github.com/TEDI-Design-System/angular/issues/528) ([#732](https://github.com/TEDI-Design-System/angular/issues/732)) ([d36eddd](https://github.com/TEDI-Design-System/angular/commit/d36eddd55ae5e80ba4ed14f558658c405f1fba55))
* **carousel:** add swipeThreshold input and improve swipe navigation [#187](https://github.com/TEDI-Design-System/angular/issues/187) ([#733](https://github.com/TEDI-Design-System/angular/issues/733)) ([834fa55](https://github.com/TEDI-Design-System/angular/commit/834fa55bbaf181bfeb284c9d7176fac3177cdb8d))
* **checkbox,radio:** apply new variables to Checkbox and Radio [#784](https://github.com/TEDI-Design-System/angular/issues/784) ([#808](https://github.com/TEDI-Design-System/angular/issues/808)) ([92eaf7b](https://github.com/TEDI-Design-System/angular/commit/92eaf7b3a9249b4bb7bc834b3cc069b0016b4fb5))
* **form-field,date-field,time-field:** clearable set once on the form field [#572](https://github.com/TEDI-Design-System/angular/issues/572) ([#573](https://github.com/TEDI-Design-System/angular/issues/573)) ([8c98710](https://github.com/TEDI-Design-System/angular/commit/8c98710e1afecefe2518a53bd9f8c6dc6934631d))
* **form-field,select,search:** add clear button interaction option [#569](https://github.com/TEDI-Design-System/angular/issues/569) ([#737](https://github.com/TEDI-Design-System/angular/issues/737)) ([4f0f119](https://github.com/TEDI-Design-System/angular/commit/4f0f1197df899581d853626a15bce6f18c104bd1))
* **icon:** Allow Loading A Single Icon Font Style [#774](https://github.com/TEDI-Design-System/angular/issues/774) ([#775](https://github.com/TEDI-Design-System/angular/issues/775)) ([74f906c](https://github.com/TEDI-Design-System/angular/commit/74f906cd8e558e305a50ef3e412f8c2934fcd8f8))
* **input-group:** mark community InputGroup as deprecated [#762](https://github.com/TEDI-Design-System/angular/issues/762) ([#771](https://github.com/TEDI-Design-System/angular/issues/771)) ([8824272](https://github.com/TEDI-Design-System/angular/commit/8824272c4c98d3c3586fdcff4960cd62e627f785))
* **popover:** add offset input [#802](https://github.com/TEDI-Design-System/angular/issues/802) ([#803](https://github.com/TEDI-Design-System/angular/issues/803)) ([710ef72](https://github.com/TEDI-Design-System/angular/commit/710ef722f50c1e600fec6a8444e8c8965fb092e3))
* **print:** add tediPrint directive [#651](https://github.com/TEDI-Design-System/angular/issues/651) ([#671](https://github.com/TEDI-Design-System/angular/issues/671)) ([8f2877f](https://github.com/TEDI-Design-System/angular/commit/8f2877f843e916a44635ce550dcf3839deb4c1f0))
* **select:** clearable defaults to true [#745](https://github.com/TEDI-Design-System/angular/issues/745) ([#753](https://github.com/TEDI-Design-System/angular/issues/753)) ([78c907a](https://github.com/TEDI-Design-System/angular/commit/78c907a3dd9bd2fba7d6bbc0d182544f4244d728))
* **table:** allow an accessible name on tables with no caption [#656](https://github.com/TEDI-Design-System/angular/issues/656) ([#721](https://github.com/TEDI-Design-System/angular/issues/721)) ([73712e9](https://github.com/TEDI-Design-System/angular/commit/73712e91956c8c07471c59c8df337cdf21dabb59))
* **table:** allow header alignment separate from column cells [#670](https://github.com/TEDI-Design-System/angular/issues/670) ([#718](https://github.com/TEDI-Design-System/angular/issues/718)) ([6165dcc](https://github.com/TEDI-Design-System/angular/commit/6165dcce746312c765b1da16c6754f99238b91a0))
* **textarea:** make Textarea clearable and drop the maxRows default [#751](https://github.com/TEDI-Design-System/angular/issues/751) ([#811](https://github.com/TEDI-Design-System/angular/issues/811)) ([31e7f13](https://github.com/TEDI-Design-System/angular/commit/31e7f13d1bc1348b97183240ac01208116fbe541))


### BREAKING CHANGES

* **textarea:** tedi-textarea now shows the form field's clear button once it has a value. Pass
[clearable]="false" on the form field to opt out.
* **textarea:** tedi-textarea's maxRows no longer defaults to 12, so an autoGrow textarea grows
without a row limit. Set maxRows or maxHeight to cap it.
* **dropdown-item-value:** DropdownItemValue is now OptionContent.
Update Angular imports, component/label/meta elements, and custom CSS selectors.
* **select:** tedi-select's clearable now defaults to true, so selects
that showed no clear button now show one once they have a value. Pass
[clearable]="false" to opt out.
* **select:** an option with value '' now leaves the select empty
instead of showing as selected. Use showSelectAll for "select all" in a
multiselect, or the placeholder to label the empty state.
* **form-field,date-field,time-field:** tedi-form-field's clearable now defaults to true, so text
fields that previously showed no clear button now show one once they have a
value. Textareas never show one. Pass [clearable]="false" to opt out.

# [9.0.0-rc.14](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0-rc.13...angular-9.0.0-rc.14) (2026-10-29)


### Features

* **textarea:** make Textarea clearable and drop the maxRows default [#751](https://github.com/TEDI-Design-System/angular/issues/751) ([#811](https://github.com/TEDI-Design-System/angular/issues/811)) ([31e7f13](https://github.com/TEDI-Design-System/angular/commit/31e7f13d1bc1348b97183240ac01208116fbe541))


### BREAKING CHANGES

* **textarea:** tedi-textarea now shows the form field's clear button once it has a value. Pass
[clearable]="false" on the form field to opt out.
* **textarea:** tedi-textarea's maxRows no longer defaults to 12, so an autoGrow textarea grows
without a row limit. Set maxRows or maxHeight to cap it.

# [9.0.0-rc.13](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0-rc.12...angular-9.0.0-rc.13) (2026-10-29)


### Bug Fixes

* **select:** remove core's focus outline from the trigger [#713](https://github.com/TEDI-Design-System/angular/issues/713) ([#724](https://github.com/TEDI-Design-System/angular/issues/724)) ([0c7ade0](https://github.com/TEDI-Design-System/angular/commit/0c7ade05ec110d9df59e696b59b773b40b1d1e9f))

# [9.0.0-rc.12](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0-rc.11...angular-9.0.0-rc.12) (2026-10-28)


### Features

* **checkbox,radio:** apply new variables to Checkbox and Radio [#784](https://github.com/TEDI-Design-System/angular/issues/784) ([#808](https://github.com/TEDI-Design-System/angular/issues/808)) ([92eaf7b](https://github.com/TEDI-Design-System/angular/commit/92eaf7b3a9249b4bb7bc834b3cc069b0016b4fb5))

# [9.0.0-rc.11](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0-rc.10...angular-9.0.0-rc.11) (2026-10-28)


### Code Refactoring

* **dropdown-item-value:** rename to OptionContent [#491](https://github.com/TEDI-Design-System/angular/issues/491) ([#741](https://github.com/TEDI-Design-System/angular/issues/741)) ([c6adb30](https://github.com/TEDI-Design-System/angular/commit/c6adb3039dd0a22cb003321be6a6886f6818b634))


### BREAKING CHANGES

* **dropdown-item-value:** DropdownItemValue is now OptionContent.
Update Angular imports, component/label/meta elements, and custom CSS selectors.

# [9.0.0-rc.10](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0-rc.9...angular-9.0.0-rc.10) (2026-10-23)


### Features

* **carousel:** add swipeThreshold input and improve swipe navigation [#187](https://github.com/TEDI-Design-System/angular/issues/187) ([#733](https://github.com/TEDI-Design-System/angular/issues/733)) ([834fa55](https://github.com/TEDI-Design-System/angular/commit/834fa55bbaf181bfeb284c9d7176fac3177cdb8d))

# [9.0.0-rc.9](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0-rc.8...angular-9.0.0-rc.9) (2026-10-22)


### Bug Fixes

* **modal:** support left and right footer content [#668](https://github.com/TEDI-Design-System/angular/issues/668) ([#711](https://github.com/TEDI-Design-System/angular/issues/711)) ([d0bd5da](https://github.com/TEDI-Design-System/angular/commit/d0bd5dade98ef910843c817353ad2e4c918b4377))

# [9.0.0-rc.8](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0-rc.7...angular-9.0.0-rc.8) (2026-10-22)


### Features

* **popover:** add offset input [#802](https://github.com/TEDI-Design-System/angular/issues/802) ([#803](https://github.com/TEDI-Design-System/angular/issues/803)) ([710ef72](https://github.com/TEDI-Design-System/angular/commit/710ef722f50c1e600fec6a8444e8c8965fb092e3))

# [9.0.0-rc.7](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0-rc.6...angular-9.0.0-rc.7) (2026-10-22)


### Bug Fixes

* **dropdown:** keep checkbox trigger semantics and open on Enter [#669](https://github.com/TEDI-Design-System/angular/issues/669) ([#703](https://github.com/TEDI-Design-System/angular/issues/703)) ([5f7a52c](https://github.com/TEDI-Design-System/angular/commit/5f7a52c7c9d1f233af14aa2efb73d756f1e408c8))

# [9.0.0-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0-rc.5...angular-9.0.0-rc.6) (2026-10-22)


### Features

* **print:** add tediPrint directive [#651](https://github.com/TEDI-Design-System/angular/issues/651) ([#671](https://github.com/TEDI-Design-System/angular/issues/671)) ([8f2877f](https://github.com/TEDI-Design-System/angular/commit/8f2877f843e916a44635ce550dcf3839deb4c1f0))

# [9.0.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0-rc.4...angular-9.0.0-rc.5) (2026-10-19)


### Features

* **icon:** Allow Loading A Single Icon Font Style [#774](https://github.com/TEDI-Design-System/angular/issues/774) ([#775](https://github.com/TEDI-Design-System/angular/issues/775)) ([74f906c](https://github.com/TEDI-Design-System/angular/commit/74f906cd8e558e305a50ef3e412f8c2934fcd8f8))

# [9.0.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0-rc.3...angular-9.0.0-rc.4) (2026-10-09)


### Bug Fixes

* **time-picker:** correct item height and ignore engine-driven scrolls [#678](https://github.com/TEDI-Design-System/angular/issues/678) ([#681](https://github.com/TEDI-Design-System/angular/issues/681)) ([ee0d698](https://github.com/TEDI-Design-System/angular/commit/ee0d6983754a1180d0f8024da1c43bc92aedbb70))

# [9.0.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0-rc.2...angular-9.0.0-rc.3) (2026-10-09)


### Features

* **input-group:** mark community InputGroup as deprecated [#762](https://github.com/TEDI-Design-System/angular/issues/762) ([#771](https://github.com/TEDI-Design-System/angular/issues/771)) ([8824272](https://github.com/TEDI-Design-System/angular/commit/8824272c4c98d3c3586fdcff4960cd62e627f785))

# [9.0.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-9.0.0-rc.1...angular-9.0.0-rc.2) (2026-10-07)


### Features

* **select:** clearable defaults to true [#745](https://github.com/TEDI-Design-System/angular/issues/745) ([#753](https://github.com/TEDI-Design-System/angular/issues/753)) ([78c907a](https://github.com/TEDI-Design-System/angular/commit/78c907a3dd9bd2fba7d6bbc0d182544f4244d728))


### BREAKING CHANGES

* **select:** tedi-select's clearable now defaults to true, so selects
that showed no clear button now show one once they have a value. Pass
[clearable]="false" to opt out.
* **select:** an option with value '' now leaves the select empty
instead of showing as selected. Use showSelectAll for "select all" in a
multiselect, or the placeholder to label the empty state.

# [9.0.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-8.2.0-rc.7...angular-9.0.0-rc.1) (2026-10-01)


### Features

* **form-field,date-field,time-field:** clearable set once on the form field [#572](https://github.com/TEDI-Design-System/angular/issues/572) ([#573](https://github.com/TEDI-Design-System/angular/issues/573)) ([8c98710](https://github.com/TEDI-Design-System/angular/commit/8c98710e1afecefe2518a53bd9f8c6dc6934631d))


### BREAKING CHANGES

* **form-field,date-field,time-field:** tedi-form-field's clearable now defaults to true, so text
fields that previously showed no clear button now show one once they have a
value. Textareas never show one. Pass [clearable]="false" to opt out.

# [8.2.0-rc.7](https://github.com/TEDI-Design-System/angular/compare/angular-8.2.0-rc.6...angular-8.2.0-rc.7) (2026-09-29)


### Features

* **form-field,select,search:** add clear button interaction option [#569](https://github.com/TEDI-Design-System/angular/issues/569) ([#737](https://github.com/TEDI-Design-System/angular/issues/737)) ([4f0f119](https://github.com/TEDI-Design-System/angular/commit/4f0f1197df899581d853626a15bce6f18c104bd1))

# [8.2.0-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-8.2.0-rc.5...angular-8.2.0-rc.6) (2026-09-29)


### Features

* **carousel:** add floating buttons and bounded navigation [#528](https://github.com/TEDI-Design-System/angular/issues/528) ([#732](https://github.com/TEDI-Design-System/angular/issues/732)) ([d36eddd](https://github.com/TEDI-Design-System/angular/commit/d36eddd55ae5e80ba4ed14f558658c405f1fba55))

# [8.2.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-8.2.0-rc.4...angular-8.2.0-rc.5) (2026-09-29)


### Bug Fixes

* **modal:** let modals confirm before closing [#674](https://github.com/TEDI-Design-System/angular/issues/674) ([#709](https://github.com/TEDI-Design-System/angular/issues/709)) ([393e050](https://github.com/TEDI-Design-System/angular/commit/393e05048d2ac9eefd8984436cd8998efb81b52b))

# [8.2.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-8.2.0-rc.3...angular-8.2.0-rc.4) (2026-09-25)


### Bug Fixes

* **date-field:** allow clearing the value in readOnly mode [#726](https://github.com/TEDI-Design-System/angular/issues/726) ([#728](https://github.com/TEDI-Design-System/angular/issues/728)) ([9eca712](https://github.com/TEDI-Design-System/angular/commit/9eca712e8f413e33b94134d2e5b80da8cbcacbc8))

# [8.2.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-8.2.0-rc.2...angular-8.2.0-rc.3) (2026-09-25)


### Features

* **table:** allow an accessible name on tables with no caption [#656](https://github.com/TEDI-Design-System/angular/issues/656) ([#721](https://github.com/TEDI-Design-System/angular/issues/721)) ([73712e9](https://github.com/TEDI-Design-System/angular/commit/73712e91956c8c07471c59c8df337cdf21dabb59))

# [8.2.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-8.2.0-rc.1...angular-8.2.0-rc.2) (2026-09-25)


### Bug Fixes

* **table:** show custom pagination results in both paginators [#667](https://github.com/TEDI-Design-System/angular/issues/667) ([#720](https://github.com/TEDI-Design-System/angular/issues/720)) ([bdf68ea](https://github.com/TEDI-Design-System/angular/commit/bdf68eab049c5ef8e043e9f1bd3e1b32242dc38c))

# [8.2.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.1...angular-8.2.0-rc.1) (2026-09-25)


### Features

* **table:** allow header alignment separate from column cells [#670](https://github.com/TEDI-Design-System/angular/issues/670) ([#718](https://github.com/TEDI-Design-System/angular/issues/718)) ([6165dcc](https://github.com/TEDI-Design-System/angular/commit/6165dcce746312c765b1da16c6754f99238b91a0))

## [8.1.1](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0...angular-8.1.1) (2026-09-24)


### Bug Fixes

* **table-of-contents, filter, number-field:** replaced invalid css vars [#717](https://github.com/TEDI-Design-System/angular/issues/717) ([4d5c107](https://github.com/TEDI-Design-System/angular/commit/4d5c1079a6acea2feffbe56d549e446a7fa44a32))

# [8.1.0](https://github.com/TEDI-Design-System/angular/compare/angular-8.0.0...angular-8.1.0) (2026-09-24)


### Bug Fixes

* **alert:** apply type-specific text color variables [#611](https://github.com/TEDI-Design-System/angular/issues/611) ([#676](https://github.com/TEDI-Design-System/angular/issues/676)) ([d8a984a](https://github.com/TEDI-Design-System/angular/commit/d8a984ab38566f682c3996310bce66fcffa0e6fd))
* **breadcrumbs:** better wcag support [#541](https://github.com/TEDI-Design-System/angular/issues/541) ([#619](https://github.com/TEDI-Design-System/angular/issues/619)) ([fe5d897](https://github.com/TEDI-Design-System/angular/commit/fe5d897592446c6085308a9d1b8923795e9d8272))
* **button-group:** restore button styles import [#698](https://github.com/TEDI-Design-System/angular/issues/698) ([#699](https://github.com/TEDI-Design-System/angular/issues/699)) ([8c7b0af](https://github.com/TEDI-Design-System/angular/commit/8c7b0af9d8287f884f8bea31bb7c6c5557d9a82b))
* **card:** replaced overflow with proper handling of border radii [#624](https://github.com/TEDI-Design-System/angular/issues/624) ([#629](https://github.com/TEDI-Design-System/angular/issues/629)) ([c5f611b](https://github.com/TEDI-Design-System/angular/commit/c5f611b5f9423b6b7af8de76fb7cacbbb4cbc4d1))
* **date-field:** add name input for native form submission [#686](https://github.com/TEDI-Design-System/angular/issues/686) ([#694](https://github.com/TEDI-Design-System/angular/issues/694)) ([54e5cf2](https://github.com/TEDI-Design-System/angular/commit/54e5cf2ddc19dd0f5e1d4ce63c17171c3b012ee0))
* **date-field:** clear uncommitted typed text on reset [#677](https://github.com/TEDI-Design-System/angular/issues/677) ([#695](https://github.com/TEDI-Design-System/angular/issues/695)) ([a28467d](https://github.com/TEDI-Design-System/angular/commit/a28467db692ec715d3bc0cc81870a7078eb1797f))
* **date-field:** forward aria-describedby to the input [#675](https://github.com/TEDI-Design-System/angular/issues/675) ([#696](https://github.com/TEDI-Design-System/angular/issues/696)) ([7fd89ac](https://github.com/TEDI-Design-System/angular/commit/7fd89ac10b89b17ebd59c6c8f1a77f4b95837866))
* **date-picker:** fixed overflow when next month has fewer days [#635](https://github.com/TEDI-Design-System/angular/issues/635) ([#636](https://github.com/TEDI-Design-System/angular/issues/636)) ([dcbb05c](https://github.com/TEDI-Design-System/angular/commit/dcbb05c4b649f6430903dac91656add57c1c38ae))
* **floating-button:** use tedi-floating-button class names [#649](https://github.com/TEDI-Design-System/angular/issues/649) ([#712](https://github.com/TEDI-Design-System/angular/issues/712)) ([400dd9a](https://github.com/TEDI-Design-System/angular/commit/400dd9a1807dc4384ffe9c14c60975ce818bba0e))
* **modal:** name the dialog from its header heading [#680](https://github.com/TEDI-Design-System/angular/issues/680) ([#683](https://github.com/TEDI-Design-System/angular/issues/683)) ([368524e](https://github.com/TEDI-Design-System/angular/commit/368524e4d83a368609b92e9a654ff4bf0872a4e3))
* **modal:** remove unused provideAnimations from stories [#706](https://github.com/TEDI-Design-System/angular/issues/706) ([#708](https://github.com/TEDI-Design-System/angular/issues/708)) ([7452ce6](https://github.com/TEDI-Design-System/angular/commit/7452ce6b505c51f694a48b3343f4e0b8b0461945))
* **progress-bar:** fall back to generated id [#633](https://github.com/TEDI-Design-System/angular/issues/633) ([#634](https://github.com/TEDI-Design-System/angular/issues/634)) ([6115cd4](https://github.com/TEDI-Design-System/angular/commit/6115cd41f2d0f15b9e3c4084e69e15c87a3e7a40))
* **select:** add name input for native form submission [#672](https://github.com/TEDI-Design-System/angular/issues/672) ([#701](https://github.com/TEDI-Design-System/angular/issues/701)) ([8eae4ea](https://github.com/TEDI-Design-System/angular/commit/8eae4ea28c1f1966b04799545bef89c4e8d02655))
* **select:** set aria-invalid and aria-describedby on the combobox [#673](https://github.com/TEDI-Design-System/angular/issues/673) ([#702](https://github.com/TEDI-Design-System/angular/issues/702)) ([d67b67d](https://github.com/TEDI-Design-System/angular/commit/d67b67d8a36cd3e499cb4c18a70fdeab50ddd5f4))
* **sidenav:** now overlays the content instead of squishing it [#642](https://github.com/TEDI-Design-System/angular/issues/642) ([#644](https://github.com/TEDI-Design-System/angular/issues/644)) ([3207a38](https://github.com/TEDI-Design-System/angular/commit/3207a38180c7531c2284bfe1b85c8b2fb1a2ae7d))
* **tag:** wcag compliance improvements [#344](https://github.com/TEDI-Design-System/angular/issues/344) ([#587](https://github.com/TEDI-Design-System/angular/issues/587)) ([00257fc](https://github.com/TEDI-Design-System/angular/commit/00257fcfbef1534ab28df263186fd263e40b2273))
* **time-picker:** apply columns layout to slots variant [#609](https://github.com/TEDI-Design-System/angular/issues/609) ([#621](https://github.com/TEDI-Design-System/angular/issues/621)) ([cb3b625](https://github.com/TEDI-Design-System/angular/commit/cb3b62510b46e586ea5aaa8b76e35a8d259dc9c2))
* **timeline:** align card variant paddings with design [#568](https://github.com/TEDI-Design-System/angular/issues/568) ([#657](https://github.com/TEDI-Design-System/angular/issues/657)) ([1de21ab](https://github.com/TEDI-Design-System/angular/commit/1de21abd4969fb73a63ba7d4dc11cd3dc8b41ba6))
* **toast:** WCAG corrections [#295](https://github.com/TEDI-Design-System/angular/issues/295) ([#618](https://github.com/TEDI-Design-System/angular/issues/618)) ([b87c8b8](https://github.com/TEDI-Design-System/angular/commit/b87c8b8f8e63cd1f11c4e4da94c32adfa7528224))
* **tooltip:** update design tokens [#646](https://github.com/TEDI-Design-System/angular/issues/646) ([#647](https://github.com/TEDI-Design-System/angular/issues/647)) ([7958b00](https://github.com/TEDI-Design-System/angular/commit/7958b000e8bb44325162a8a982a6daae7473a1a5))


### Features

* added deprecation console warnings to deprecated components [#705](https://github.com/TEDI-Design-System/angular/issues/705) ([#710](https://github.com/TEDI-Design-System/angular/issues/710)) ([b635a18](https://github.com/TEDI-Design-System/angular/commit/b635a186e263df8fdc55018995622b42ec23e732))
* **floating-button:** new TEDI-Ready component [#649](https://github.com/TEDI-Design-System/angular/issues/649) ([#659](https://github.com/TEDI-Design-System/angular/issues/659)) ([078dcc0](https://github.com/TEDI-Design-System/angular/commit/078dcc028e97b1ce734cf5171f1d53428934269c))
* **heading-with-icon:** new TEDI-Ready component [#1](https://github.com/TEDI-Design-System/angular/issues/1) ([#660](https://github.com/TEDI-Design-System/angular/issues/660)) ([7215693](https://github.com/TEDI-Design-System/angular/commit/72156933f7a028ee435fe125c0e7f91b79009f2f))
* **progress-bar:** add opt-in value announcements [#655](https://github.com/TEDI-Design-System/angular/issues/655) ([#663](https://github.com/TEDI-Design-System/angular/issues/663)) ([c680429](https://github.com/TEDI-Design-System/angular/commit/c680429c9a1554f87bd9ede03042eff4ffd66420))
* **search:** added built-in autocomplete [#613](https://github.com/TEDI-Design-System/angular/issues/613) ([#616](https://github.com/TEDI-Design-System/angular/issues/616)) ([0ee342c](https://github.com/TEDI-Design-System/angular/commit/0ee342c49ab7c97f11421dd1629cbe617ce5f6f2))
* **select:** add value input to apply selection on first render [#679](https://github.com/TEDI-Design-System/angular/issues/679) ([#682](https://github.com/TEDI-Design-System/angular/issues/682)) ([5f563fe](https://github.com/TEDI-Design-System/angular/commit/5f563fe0933d994c5a1e9e269eeef4a8c69fb4a4))
* **skeleton:** New TEDI-ready component [#8](https://github.com/TEDI-Design-System/angular/issues/8) ([#645](https://github.com/TEDI-Design-System/angular/issues/645)) ([9cee6d8](https://github.com/TEDI-Design-System/angular/commit/9cee6d8a4d5d3520c84d990f45a58fe455c018cb))
* **table-of-contents:** add new TEDI-Ready component [#543](https://github.com/TEDI-Design-System/angular/issues/543) ([#551](https://github.com/TEDI-Design-System/angular/issues/551)) ([0378eb8](https://github.com/TEDI-Design-System/angular/commit/0378eb8417d3f956d50c6613e66a11df34cec23b))
* **truncate:** add TEDI-Ready Truncate component [#652](https://github.com/TEDI-Design-System/angular/issues/652) ([#664](https://github.com/TEDI-Design-System/angular/issues/664)) ([ddb319e](https://github.com/TEDI-Design-System/angular/commit/ddb319e50e004f84c6a0cc3889ecf861a74652d3))

# [8.1.0-rc.22](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.21...angular-8.1.0-rc.22) (2026-09-24)


### Features

* added deprecation console warnings to deprecated components [#705](https://github.com/TEDI-Design-System/angular/issues/705) ([#710](https://github.com/TEDI-Design-System/angular/issues/710)) ([b635a18](https://github.com/TEDI-Design-System/angular/commit/b635a186e263df8fdc55018995622b42ec23e732))

# [8.1.0-rc.21](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.20...angular-8.1.0-rc.21) (2026-09-24)


### Bug Fixes

* **floating-button:** use tedi-floating-button class names [#649](https://github.com/TEDI-Design-System/angular/issues/649) ([#712](https://github.com/TEDI-Design-System/angular/issues/712)) ([400dd9a](https://github.com/TEDI-Design-System/angular/commit/400dd9a1807dc4384ffe9c14c60975ce818bba0e))

# [8.1.0-rc.20](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.19...angular-8.1.0-rc.20) (2026-09-23)


### Bug Fixes

* **select:** set aria-invalid and aria-describedby on the combobox [#673](https://github.com/TEDI-Design-System/angular/issues/673) ([#702](https://github.com/TEDI-Design-System/angular/issues/702)) ([d67b67d](https://github.com/TEDI-Design-System/angular/commit/d67b67d8a36cd3e499cb4c18a70fdeab50ddd5f4))

# [8.1.0-rc.19](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.18...angular-8.1.0-rc.19) (2026-09-23)


### Bug Fixes

* **modal:** remove unused provideAnimations from stories [#706](https://github.com/TEDI-Design-System/angular/issues/706) ([#708](https://github.com/TEDI-Design-System/angular/issues/708)) ([7452ce6](https://github.com/TEDI-Design-System/angular/commit/7452ce6b505c51f694a48b3343f4e0b8b0461945))

# [8.1.0-rc.18](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.17...angular-8.1.0-rc.18) (2026-09-23)


### Features

* **table-of-contents:** add new TEDI-Ready component [#543](https://github.com/TEDI-Design-System/angular/issues/543) ([#551](https://github.com/TEDI-Design-System/angular/issues/551)) ([0378eb8](https://github.com/TEDI-Design-System/angular/commit/0378eb8417d3f956d50c6613e66a11df34cec23b))

# [8.1.0-rc.17](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.16...angular-8.1.0-rc.17) (2026-09-23)


### Bug Fixes

* **select:** add name input for native form submission [#672](https://github.com/TEDI-Design-System/angular/issues/672) ([#701](https://github.com/TEDI-Design-System/angular/issues/701)) ([8eae4ea](https://github.com/TEDI-Design-System/angular/commit/8eae4ea28c1f1966b04799545bef89c4e8d02655))

# [8.1.0-rc.16](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.15...angular-8.1.0-rc.16) (2026-09-23)


### Bug Fixes

* **date-field:** forward aria-describedby to the input [#675](https://github.com/TEDI-Design-System/angular/issues/675) ([#696](https://github.com/TEDI-Design-System/angular/issues/696)) ([7fd89ac](https://github.com/TEDI-Design-System/angular/commit/7fd89ac10b89b17ebd59c6c8f1a77f4b95837866))

# [8.1.0-rc.15](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.14...angular-8.1.0-rc.15) (2026-09-23)


### Bug Fixes

* **date-field:** clear uncommitted typed text on reset [#677](https://github.com/TEDI-Design-System/angular/issues/677) ([#695](https://github.com/TEDI-Design-System/angular/issues/695)) ([a28467d](https://github.com/TEDI-Design-System/angular/commit/a28467db692ec715d3bc0cc81870a7078eb1797f))

# [8.1.0-rc.14](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.13...angular-8.1.0-rc.14) (2026-09-23)


### Bug Fixes

* **date-field:** add name input for native form submission [#686](https://github.com/TEDI-Design-System/angular/issues/686) ([#694](https://github.com/TEDI-Design-System/angular/issues/694)) ([54e5cf2](https://github.com/TEDI-Design-System/angular/commit/54e5cf2ddc19dd0f5e1d4ce63c17171c3b012ee0))

# [8.1.0-rc.13](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.12...angular-8.1.0-rc.13) (2026-09-23)


### Bug Fixes

* **button-group:** restore button styles import [#698](https://github.com/TEDI-Design-System/angular/issues/698) ([#699](https://github.com/TEDI-Design-System/angular/issues/699)) ([8c7b0af](https://github.com/TEDI-Design-System/angular/commit/8c7b0af9d8287f884f8bea31bb7c6c5557d9a82b))

# [8.1.0-rc.12](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.11...angular-8.1.0-rc.12) (2026-09-23)


### Bug Fixes

* **breadcrumbs:** better wcag support [#541](https://github.com/TEDI-Design-System/angular/issues/541) ([#619](https://github.com/TEDI-Design-System/angular/issues/619)) ([fe5d897](https://github.com/TEDI-Design-System/angular/commit/fe5d897592446c6085308a9d1b8923795e9d8272))

# [8.1.0-rc.11](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.10...angular-8.1.0-rc.11) (2026-09-22)


### Features

* **floating-button:** new TEDI-Ready component [#649](https://github.com/TEDI-Design-System/angular/issues/649) ([#659](https://github.com/TEDI-Design-System/angular/issues/659)) ([078dcc0](https://github.com/TEDI-Design-System/angular/commit/078dcc028e97b1ce734cf5171f1d53428934269c))

# [8.1.0-rc.10](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.9...angular-8.1.0-rc.10) (2026-09-22)


### Bug Fixes

* **toast:** WCAG corrections [#295](https://github.com/TEDI-Design-System/angular/issues/295) ([#618](https://github.com/TEDI-Design-System/angular/issues/618)) ([b87c8b8](https://github.com/TEDI-Design-System/angular/commit/b87c8b8f8e63cd1f11c4e4da94c32adfa7528224))

# [8.1.0-rc.9](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.8...angular-8.1.0-rc.9) (2026-09-21)


### Features

* **search:** added built-in autocomplete [#613](https://github.com/TEDI-Design-System/angular/issues/613) ([#616](https://github.com/TEDI-Design-System/angular/issues/616)) ([0ee342c](https://github.com/TEDI-Design-System/angular/commit/0ee342c49ab7c97f11421dd1629cbe617ce5f6f2))

# [8.1.0-rc.8](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.7...angular-8.1.0-rc.8) (2026-09-18)


### Features

* **heading-with-icon:** new TEDI-Ready component [#1](https://github.com/TEDI-Design-System/angular/issues/1) ([#660](https://github.com/TEDI-Design-System/angular/issues/660)) ([7215693](https://github.com/TEDI-Design-System/angular/commit/72156933f7a028ee435fe125c0e7f91b79009f2f))

# [8.1.0-rc.7](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.6...angular-8.1.0-rc.7) (2026-09-18)


### Features

* **skeleton:** New TEDI-ready component [#8](https://github.com/TEDI-Design-System/angular/issues/8) ([#645](https://github.com/TEDI-Design-System/angular/issues/645)) ([9cee6d8](https://github.com/TEDI-Design-System/angular/commit/9cee6d8a4d5d3520c84d990f45a58fe455c018cb))

# [8.1.0-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.5...angular-8.1.0-rc.6) (2026-09-18)


### Features

* **select:** add value input to apply selection on first render [#679](https://github.com/TEDI-Design-System/angular/issues/679) ([#682](https://github.com/TEDI-Design-System/angular/issues/682)) ([5f563fe](https://github.com/TEDI-Design-System/angular/commit/5f563fe0933d994c5a1e9e269eeef4a8c69fb4a4))

# [8.1.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.4...angular-8.1.0-rc.5) (2026-09-18)


### Bug Fixes

* **modal:** name the dialog from its header heading [#680](https://github.com/TEDI-Design-System/angular/issues/680) ([#683](https://github.com/TEDI-Design-System/angular/issues/683)) ([368524e](https://github.com/TEDI-Design-System/angular/commit/368524e4d83a368609b92e9a654ff4bf0872a4e3))

# [8.1.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.3...angular-8.1.0-rc.4) (2026-09-17)


### Features

* **truncate:** add TEDI-Ready Truncate component [#652](https://github.com/TEDI-Design-System/angular/issues/652) ([#664](https://github.com/TEDI-Design-System/angular/issues/664)) ([ddb319e](https://github.com/TEDI-Design-System/angular/commit/ddb319e50e004f84c6a0cc3889ecf861a74652d3))

# [8.1.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.2...angular-8.1.0-rc.3) (2026-09-17)


### Bug Fixes

* **alert:** apply type-specific text color variables [#611](https://github.com/TEDI-Design-System/angular/issues/611) ([#676](https://github.com/TEDI-Design-System/angular/issues/676)) ([d8a984a](https://github.com/TEDI-Design-System/angular/commit/d8a984ab38566f682c3996310bce66fcffa0e6fd))

# [8.1.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-8.1.0-rc.1...angular-8.1.0-rc.2) (2026-09-15)


### Bug Fixes

* **timeline:** align card variant paddings with design [#568](https://github.com/TEDI-Design-System/angular/issues/568) ([#657](https://github.com/TEDI-Design-System/angular/issues/657)) ([1de21ab](https://github.com/TEDI-Design-System/angular/commit/1de21abd4969fb73a63ba7d4dc11cd3dc8b41ba6))

# [8.1.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-8.0.1-rc.7...angular-8.1.0-rc.1) (2026-09-15)


### Features

* **progress-bar:** add opt-in value announcements [#655](https://github.com/TEDI-Design-System/angular/issues/655) ([#663](https://github.com/TEDI-Design-System/angular/issues/663)) ([c680429](https://github.com/TEDI-Design-System/angular/commit/c680429c9a1554f87bd9ede03042eff4ffd66420))

## [8.0.1-rc.7](https://github.com/TEDI-Design-System/angular/compare/angular-8.0.1-rc.6...angular-8.0.1-rc.7) (2026-09-09)


### Bug Fixes

* **sidenav:** now overlays the content instead of squishing it [#642](https://github.com/TEDI-Design-System/angular/issues/642) ([#644](https://github.com/TEDI-Design-System/angular/issues/644)) ([3207a38](https://github.com/TEDI-Design-System/angular/commit/3207a38180c7531c2284bfe1b85c8b2fb1a2ae7d))

## [8.0.1-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-8.0.1-rc.5...angular-8.0.1-rc.6) (2026-09-08)


### Bug Fixes

* **tooltip:** update design tokens [#646](https://github.com/TEDI-Design-System/angular/issues/646) ([#647](https://github.com/TEDI-Design-System/angular/issues/647)) ([7958b00](https://github.com/TEDI-Design-System/angular/commit/7958b000e8bb44325162a8a982a6daae7473a1a5))

## [8.0.1-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-8.0.1-rc.4...angular-8.0.1-rc.5) (2026-09-02)


### Bug Fixes

* **tag:** wcag compliance improvements [#344](https://github.com/TEDI-Design-System/angular/issues/344) ([#587](https://github.com/TEDI-Design-System/angular/issues/587)) ([00257fc](https://github.com/TEDI-Design-System/angular/commit/00257fcfbef1534ab28df263186fd263e40b2273))

## [8.0.1-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-8.0.1-rc.3...angular-8.0.1-rc.4) (2026-08-31)


### Bug Fixes

* **card:** replaced overflow with proper handling of border radii [#624](https://github.com/TEDI-Design-System/angular/issues/624) ([#629](https://github.com/TEDI-Design-System/angular/issues/629)) ([c5f611b](https://github.com/TEDI-Design-System/angular/commit/c5f611b5f9423b6b7af8de76fb7cacbbb4cbc4d1))

## [8.0.1-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-8.0.1-rc.2...angular-8.0.1-rc.3) (2026-08-31)


### Bug Fixes

* **progress-bar:** fall back to generated id [#633](https://github.com/TEDI-Design-System/angular/issues/633) ([#634](https://github.com/TEDI-Design-System/angular/issues/634)) ([6115cd4](https://github.com/TEDI-Design-System/angular/commit/6115cd41f2d0f15b9e3c4084e69e15c87a3e7a40))

## [8.0.1-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-8.0.1-rc.1...angular-8.0.1-rc.2) (2026-08-31)


### Bug Fixes

* **date-picker:** fixed overflow when next month has fewer days [#635](https://github.com/TEDI-Design-System/angular/issues/635) ([#636](https://github.com/TEDI-Design-System/angular/issues/636)) ([dcbb05c](https://github.com/TEDI-Design-System/angular/commit/dcbb05c4b649f6430903dac91656add57c1c38ae))

## [8.0.1-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-8.0.0...angular-8.0.1-rc.1) (2026-08-28)


### Bug Fixes

* **time-picker:** apply columns layout to slots variant [#609](https://github.com/TEDI-Design-System/angular/issues/609) ([#621](https://github.com/TEDI-Design-System/angular/issues/621)) ([cb3b625](https://github.com/TEDI-Design-System/angular/commit/cb3b62510b46e586ea5aaa8b76e35a8d259dc9c2))

# [8.0.0](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0...angular-8.0.0) (2026-08-27)


### Bug Fixes

* **community-tabs-fix:** community tabs will no longer allow multiple elements to be selected [#112](https://github.com/TEDI-Design-System/angular/issues/112) ([9e1c43a](https://github.com/TEDI-Design-System/angular/commit/9e1c43ae3439d12a3147a0c41bda639022f2b573))
* **date-picker:** reject manually entered disabled date [#610](https://github.com/TEDI-Design-System/angular/issues/610) ([#622](https://github.com/TEDI-Design-System/angular/issues/622)) ([a214973](https://github.com/TEDI-Design-System/angular/commit/a21497391f95891b34af944b8a88318385341dca))
* **ellipsis:** prevent inherited nowrap from hiding ellipsis [#606](https://github.com/TEDI-Design-System/angular/issues/606) ([#623](https://github.com/TEDI-Design-System/angular/issues/623)) ([ae8fc6b](https://github.com/TEDI-Design-System/angular/commit/ae8fc6b709b21ef0b8fcd51f3e6d1d5d363a51ad))
* **form-field:** wrapper is not required by controls anymore [#612](https://github.com/TEDI-Design-System/angular/issues/612) ([#617](https://github.com/TEDI-Design-System/angular/issues/617)) ([4594f0a](https://github.com/TEDI-Design-System/angular/commit/4594f0a5d606af6c73fcd5bc37074f8986ce7138))
* **table:** design review changes [#463](https://github.com/TEDI-Design-System/angular/issues/463) ([74b16a5](https://github.com/TEDI-Design-System/angular/commit/74b16a5afa30f193459a9a80896086dbd67cae1f))
* **tooltip:** better screen reader support [#45](https://github.com/TEDI-Design-System/angular/issues/45) ([#585](https://github.com/TEDI-Design-System/angular/issues/585)) ([f067bb2](https://github.com/TEDI-Design-System/angular/commit/f067bb26a5e1b04c57307b26b106aef1a96bc917))


### Features

* **icons:** bump core to 6.5.0 for expanded material symbols set [#604](https://github.com/TEDI-Design-System/angular/issues/604) ([#605](https://github.com/TEDI-Design-System/angular/issues/605)) ([72f64c7](https://github.com/TEDI-Design-System/angular/commit/72f64c7909f850a936cce7bdf82951373726d07f))
* **textarea:** add new TEDI-ready component [#540](https://github.com/TEDI-Design-System/angular/issues/540) ([#542](https://github.com/TEDI-Design-System/angular/issues/542)) ([28e8b04](https://github.com/TEDI-Design-System/angular/commit/28e8b04a2ce5c8110b657814d880606eaab22b1a))


### BREAKING CHANGES

* **form-field:** form-field behavior changed, refer to migration guide

# [8.0.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-8.0.0-rc.2...angular-8.0.0-rc.3) (2026-08-27)


### Bug Fixes

* **date-picker:** reject manually entered disabled date [#610](https://github.com/TEDI-Design-System/angular/issues/610) ([#622](https://github.com/TEDI-Design-System/angular/issues/622)) ([a214973](https://github.com/TEDI-Design-System/angular/commit/a21497391f95891b34af944b8a88318385341dca))

# [8.0.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-8.0.0-rc.1...angular-8.0.0-rc.2) (2026-08-27)


### Bug Fixes

* **ellipsis:** prevent inherited nowrap from hiding ellipsis [#606](https://github.com/TEDI-Design-System/angular/issues/606) ([#623](https://github.com/TEDI-Design-System/angular/issues/623)) ([ae8fc6b](https://github.com/TEDI-Design-System/angular/commit/ae8fc6b709b21ef0b8fcd51f3e6d1d5d363a51ad))

# [8.0.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-7.2.0-rc.5...angular-8.0.0-rc.1) (2026-08-26)


### Bug Fixes

* **form-field:** wrapper is not required by controls anymore [#612](https://github.com/TEDI-Design-System/angular/issues/612) ([#617](https://github.com/TEDI-Design-System/angular/issues/617)) ([4594f0a](https://github.com/TEDI-Design-System/angular/commit/4594f0a5d606af6c73fcd5bc37074f8986ce7138))


### BREAKING CHANGES

* **form-field:** form-field behavior changed, refer to migration guide

# [7.2.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-7.2.0-rc.4...angular-7.2.0-rc.5) (2026-08-19)


### Bug Fixes

* **table:** design review changes [#463](https://github.com/TEDI-Design-System/angular/issues/463) ([74b16a5](https://github.com/TEDI-Design-System/angular/commit/74b16a5afa30f193459a9a80896086dbd67cae1f))

# [7.2.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-7.2.0-rc.3...angular-7.2.0-rc.4) (2026-08-13)


### Features

* **icons:** bump core to 6.5.0 for expanded material symbols set [#604](https://github.com/TEDI-Design-System/angular/issues/604) ([#605](https://github.com/TEDI-Design-System/angular/issues/605)) ([72f64c7](https://github.com/TEDI-Design-System/angular/commit/72f64c7909f850a936cce7bdf82951373726d07f))

# [7.2.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-7.2.0-rc.2...angular-7.2.0-rc.3) (2026-08-12)


### Bug Fixes

* **community-tabs-fix:** community tabs will no longer allow multiple elements to be selected [#112](https://github.com/TEDI-Design-System/angular/issues/112) ([9e1c43a](https://github.com/TEDI-Design-System/angular/commit/9e1c43ae3439d12a3147a0c41bda639022f2b573))

# [7.2.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-7.2.0-rc.1...angular-7.2.0-rc.2) (2026-08-10)


### Bug Fixes

* **tooltip:** better screen reader support [#45](https://github.com/TEDI-Design-System/angular/issues/45) ([#585](https://github.com/TEDI-Design-System/angular/issues/585)) ([f067bb2](https://github.com/TEDI-Design-System/angular/commit/f067bb26a5e1b04c57307b26b106aef1a96bc917))

# [7.2.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0...angular-7.2.0-rc.1) (2026-08-07)


### Features

* **textarea:** add new TEDI-ready component [#540](https://github.com/TEDI-Design-System/angular/issues/540) ([#542](https://github.com/TEDI-Design-System/angular/issues/542)) ([28e8b04](https://github.com/TEDI-Design-System/angular/commit/28e8b04a2ce5c8110b657814d880606eaab22b1a))

# [7.1.0](https://github.com/TEDI-Design-System/angular/compare/angular-7.0.1...angular-7.1.0) (2026-08-06)


### Bug Fixes

* **date-field:** changed min and max date defaults, exposed inputs [#590](https://github.com/TEDI-Design-System/angular/issues/590) ([#591](https://github.com/TEDI-Design-System/angular/issues/591)) ([30edbb3](https://github.com/TEDI-Design-System/angular/commit/30edbb3f34f27a56d3c1c00e70e146c65503cefc))
* **date-field:** date-field now passes value correctly to text-field [#592](https://github.com/TEDI-Design-System/angular/issues/592) ([#593](https://github.com/TEDI-Design-System/angular/issues/593)) ([5bc496e](https://github.com/TEDI-Design-System/angular/commit/5bc496eef285762b24dd16f07bb8ce4f4148849d))
* **date-picker:** fix DatePicker focus ring [#560](https://github.com/TEDI-Design-System/angular/issues/560) ([#574](https://github.com/TEDI-Design-System/angular/issues/574)) ([17f675d](https://github.com/TEDI-Design-System/angular/commit/17f675d1016f1df0b2ebf48fa2ee43c820e6c873))
* **dropdown:** skip close on certain events [#544](https://github.com/TEDI-Design-System/angular/issues/544) ([#545](https://github.com/TEDI-Design-System/angular/issues/545)) ([f9be659](https://github.com/TEDI-Design-System/angular/commit/f9be659821097949648c7896a77cc8d116af1169))
* **form-field,date-field,text-field,time-field:** value no longer cuts early [#561](https://github.com/TEDI-Design-System/angular/issues/561) ([#571](https://github.com/TEDI-Design-System/angular/issues/571)) ([17322fc](https://github.com/TEDI-Design-System/angular/commit/17322fc02b99e860ec7ea0a59dd6201dbdb293dd))
* **pagination:** community pagination results rendered twice [#548](https://github.com/TEDI-Design-System/angular/issues/548) ([2ba2bb3](https://github.com/TEDI-Design-System/angular/commit/2ba2bb36b1805dac18adf1c5c929962b7ec7146c))
* **popover,search,header:** fix Header a11y violations and document HeaderTop [#601](https://github.com/TEDI-Design-System/angular/issues/601) ([#602](https://github.com/TEDI-Design-System/angular/issues/602)) ([86312a9](https://github.com/TEDI-Design-System/angular/commit/86312a91f145c1a8368938676fa9991ee754b29a))
* **popover:** fixed popover outside-click inside modal being registered as inside [#582](https://github.com/TEDI-Design-System/angular/issues/582) ([#583](https://github.com/TEDI-Design-System/angular/issues/583)) ([139406b](https://github.com/TEDI-Design-System/angular/commit/139406b502011780becef69bfd15fb5e300cc5e5))
* **select,dropdown,popover:** hideOnScroll no longer closes overlay when scrolling its content [#562](https://github.com/TEDI-Design-System/angular/issues/562) ([#567](https://github.com/TEDI-Design-System/angular/issues/567)) ([3120825](https://github.com/TEDI-Design-System/angular/commit/3120825684b14799ce11c66e7be393679631c143))
* **select:** keep typed text and tags in view while searching [#566](https://github.com/TEDI-Design-System/angular/issues/566) ([#584](https://github.com/TEDI-Design-System/angular/issues/584)) ([6afc148](https://github.com/TEDI-Design-System/angular/commit/6afc14809d697333a8145c653a5c4b1f8f845dda))
* **select:** truncate over-wide tags in a single row [#586](https://github.com/TEDI-Design-System/angular/issues/586) ([#598](https://github.com/TEDI-Design-System/angular/issues/598)) ([68dcb27](https://github.com/TEDI-Design-System/angular/commit/68dcb27f7640d5c1978af697f6f8cc3b53bdedaf))
* **table:** scrollable table now scrolls top on page change [#549](https://github.com/TEDI-Design-System/angular/issues/549) ([#550](https://github.com/TEDI-Design-System/angular/issues/550)) ([9771fc3](https://github.com/TEDI-Design-System/angular/commit/9771fc3bfdb10ff2064cf37d50d16704112d0468))
* **tabs:** added anchor support [#594](https://github.com/TEDI-Design-System/angular/issues/594) ([#597](https://github.com/TEDI-Design-System/angular/issues/597)) ([c9a3a98](https://github.com/TEDI-Design-System/angular/commit/c9a3a9838932b2396ff7921d96a820a14fdda041))
* **text-field,time-field:** caret no longer clipped at the start of the input [#575](https://github.com/TEDI-Design-System/angular/issues/575) ([#576](https://github.com/TEDI-Design-System/angular/issues/576)) ([644d3f5](https://github.com/TEDI-Design-System/angular/commit/644d3f5fe005fa42d13bbe88f2d8d1f21de01212))
* **text-field:** support bare disabled attribute via booleanAttribute transform [#558](https://github.com/TEDI-Design-System/angular/issues/558) ([#559](https://github.com/TEDI-Design-System/angular/issues/559)) ([fad56f8](https://github.com/TEDI-Design-System/angular/commit/fad56f8f57915fb7f4b785c248f7c4a5e24d7f43))
* **textgroup:** label doesn't shrink when width is fixed [#506](https://github.com/TEDI-Design-System/angular/issues/506) ([#531](https://github.com/TEDI-Design-System/angular/issues/531)) ([4e9d713](https://github.com/TEDI-Design-System/angular/commit/4e9d713c6a1d262a9e9748e86422428222568032))


### Features

* **breadcrumbs:** new TEDI-ready component [#512](https://github.com/TEDI-Design-System/angular/issues/512) ([#518](https://github.com/TEDI-Design-System/angular/issues/518)) ([6691cd2](https://github.com/TEDI-Design-System/angular/commit/6691cd25a1c93ad286b75a84e65fe212ae089457))
* **date-field:** added hideOnScroll [#563](https://github.com/TEDI-Design-System/angular/issues/563) ([#595](https://github.com/TEDI-Design-System/angular/issues/595)) ([0dfad0f](https://github.com/TEDI-Design-System/angular/commit/0dfad0f400344d4a06603c9e6eff18fab731b1f4))
* **header:** add Header top [#311](https://github.com/TEDI-Design-System/angular/issues/311) ([#504](https://github.com/TEDI-Design-System/angular/issues/504)) ([1e2eff2](https://github.com/TEDI-Design-System/angular/commit/1e2eff22bd8752332f6b50705f7e42c0c6bc625b))
* **info-button:** focus ring offset reduced [#517](https://github.com/TEDI-Design-System/angular/issues/517) ([#521](https://github.com/TEDI-Design-System/angular/issues/521)) ([b7d06d3](https://github.com/TEDI-Design-System/angular/commit/b7d06d3b81ba3d3936a6d6f20b03f646ee41f20b))
* **input-group:** new TEDI-ready component [#18](https://github.com/TEDI-Design-System/angular/issues/18) ([#532](https://github.com/TEDI-Design-System/angular/issues/532)) ([c1728c0](https://github.com/TEDI-Design-System/angular/commit/c1728c03d039ea2f3e2bc463b96641883631cc45))
* **label-row,info-tooltip:** new components [#515](https://github.com/TEDI-Design-System/angular/issues/515) ([#525](https://github.com/TEDI-Design-System/angular/issues/525)) ([1e33865](https://github.com/TEDI-Design-System/angular/commit/1e338659344b68e9573e9f5a606839973f948a1e))
* **popover:** add Header popover variant under Popover [#442](https://github.com/TEDI-Design-System/angular/issues/442) ([#523](https://github.com/TEDI-Design-System/angular/issues/523)) ([a668b55](https://github.com/TEDI-Design-System/angular/commit/a668b55d9e89a976c571ba62f269cfe914392aa5))
* **search:** add new TEDI-ready component [#524](https://github.com/TEDI-Design-System/angular/issues/524) ([#539](https://github.com/TEDI-Design-System/angular/issues/539)) ([f637542](https://github.com/TEDI-Design-System/angular/commit/f6375420e02ad0972e7901b4013e658851d2167a))
* **select:** added virtual scroll [#552](https://github.com/TEDI-Design-System/angular/issues/552) ([#553](https://github.com/TEDI-Design-System/angular/issues/553)) ([26e10ee](https://github.com/TEDI-Design-System/angular/commit/26e10ee46b196a6390a8fb399a60124b3a79c03e))
* **slider:** new TEDI-ready component [#3](https://github.com/TEDI-Design-System/angular/issues/3) ([#526](https://github.com/TEDI-Design-System/angular/issues/526)) ([d2bf13a](https://github.com/TEDI-Design-System/angular/commit/d2bf13accf86184d71b80ece7e8f8ef44e9c5a1f))
* **table:** added getRowId and clearFilters [#565](https://github.com/TEDI-Design-System/angular/issues/565) ([#589](https://github.com/TEDI-Design-System/angular/issues/589)) ([1cf94a1](https://github.com/TEDI-Design-System/angular/commit/1cf94a148fb6deaa65fb2d0c324785b71a739623))

# [7.1.0-rc.26](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.25...angular-7.1.0-rc.26) (2026-08-06)


### Bug Fixes

* **popover,search,header:** fix Header a11y violations and document HeaderTop [#601](https://github.com/TEDI-Design-System/angular/issues/601) ([#602](https://github.com/TEDI-Design-System/angular/issues/602)) ([86312a9](https://github.com/TEDI-Design-System/angular/commit/86312a91f145c1a8368938676fa9991ee754b29a))

# [7.1.0-rc.25](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.24...angular-7.1.0-rc.25) (2026-08-06)


### Features

* **select:** added virtual scroll [#552](https://github.com/TEDI-Design-System/angular/issues/552) ([#553](https://github.com/TEDI-Design-System/angular/issues/553)) ([26e10ee](https://github.com/TEDI-Design-System/angular/commit/26e10ee46b196a6390a8fb399a60124b3a79c03e))

# [7.1.0-rc.24](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.23...angular-7.1.0-rc.24) (2026-08-06)


### Bug Fixes

* **select:** truncate over-wide tags in a single row [#586](https://github.com/TEDI-Design-System/angular/issues/586) ([#598](https://github.com/TEDI-Design-System/angular/issues/598)) ([68dcb27](https://github.com/TEDI-Design-System/angular/commit/68dcb27f7640d5c1978af697f6f8cc3b53bdedaf))

# [7.1.0-rc.23](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.22...angular-7.1.0-rc.23) (2026-08-06)


### Features

* **date-field:** added hideOnScroll [#563](https://github.com/TEDI-Design-System/angular/issues/563) ([#595](https://github.com/TEDI-Design-System/angular/issues/595)) ([0dfad0f](https://github.com/TEDI-Design-System/angular/commit/0dfad0f400344d4a06603c9e6eff18fab731b1f4))

# [7.1.0-rc.22](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.21...angular-7.1.0-rc.22) (2026-08-06)


### Bug Fixes

* **tabs:** added anchor support [#594](https://github.com/TEDI-Design-System/angular/issues/594) ([#597](https://github.com/TEDI-Design-System/angular/issues/597)) ([c9a3a98](https://github.com/TEDI-Design-System/angular/commit/c9a3a9838932b2396ff7921d96a820a14fdda041))

# [7.1.0-rc.21](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.20...angular-7.1.0-rc.21) (2026-08-05)


### Bug Fixes

* **date-field:** date-field now passes value correctly to text-field [#592](https://github.com/TEDI-Design-System/angular/issues/592) ([#593](https://github.com/TEDI-Design-System/angular/issues/593)) ([5bc496e](https://github.com/TEDI-Design-System/angular/commit/5bc496eef285762b24dd16f07bb8ce4f4148849d))

# [7.1.0-rc.20](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.19...angular-7.1.0-rc.20) (2026-08-05)


### Bug Fixes

* **date-field:** changed min and max date defaults, exposed inputs [#590](https://github.com/TEDI-Design-System/angular/issues/590) ([#591](https://github.com/TEDI-Design-System/angular/issues/591)) ([30edbb3](https://github.com/TEDI-Design-System/angular/commit/30edbb3f34f27a56d3c1c00e70e146c65503cefc))

# [7.1.0-rc.19](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.18...angular-7.1.0-rc.19) (2026-08-05)


### Features

* **table:** added getRowId and clearFilters [#565](https://github.com/TEDI-Design-System/angular/issues/565) ([#589](https://github.com/TEDI-Design-System/angular/issues/589)) ([1cf94a1](https://github.com/TEDI-Design-System/angular/commit/1cf94a148fb6deaa65fb2d0c324785b71a739623))

# [7.1.0-rc.18](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.17...angular-7.1.0-rc.18) (2026-08-05)


### Bug Fixes

* **select:** keep typed text and tags in view while searching [#566](https://github.com/TEDI-Design-System/angular/issues/566) ([#584](https://github.com/TEDI-Design-System/angular/issues/584)) ([6afc148](https://github.com/TEDI-Design-System/angular/commit/6afc14809d697333a8145c653a5c4b1f8f845dda))

# [7.1.0-rc.17](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.16...angular-7.1.0-rc.17) (2026-08-03)


### Bug Fixes

* **date-picker:** fix DatePicker focus ring [#560](https://github.com/TEDI-Design-System/angular/issues/560) ([#574](https://github.com/TEDI-Design-System/angular/issues/574)) ([17f675d](https://github.com/TEDI-Design-System/angular/commit/17f675d1016f1df0b2ebf48fa2ee43c820e6c873))

# [7.1.0-rc.16](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.15...angular-7.1.0-rc.16) (2026-08-03)


### Bug Fixes

* **popover:** fixed popover outside-click inside modal being registered as inside [#582](https://github.com/TEDI-Design-System/angular/issues/582) ([#583](https://github.com/TEDI-Design-System/angular/issues/583)) ([139406b](https://github.com/TEDI-Design-System/angular/commit/139406b502011780becef69bfd15fb5e300cc5e5))

# [7.1.0-rc.15](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.14...angular-7.1.0-rc.15) (2026-08-03)


### Bug Fixes

* **text-field,time-field:** caret no longer clipped at the start of the input [#575](https://github.com/TEDI-Design-System/angular/issues/575) ([#576](https://github.com/TEDI-Design-System/angular/issues/576)) ([644d3f5](https://github.com/TEDI-Design-System/angular/commit/644d3f5fe005fa42d13bbe88f2d8d1f21de01212))

# [7.1.0-rc.14](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.13...angular-7.1.0-rc.14) (2026-07-30)


### Features

* **search:** add new TEDI-ready component [#524](https://github.com/TEDI-Design-System/angular/issues/524) ([#539](https://github.com/TEDI-Design-System/angular/issues/539)) ([f637542](https://github.com/TEDI-Design-System/angular/commit/f6375420e02ad0972e7901b4013e658851d2167a))

# [7.1.0-rc.13](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.12...angular-7.1.0-rc.13) (2026-07-30)


### Bug Fixes

* **form-field,date-field,text-field,time-field:** value no longer cuts early [#561](https://github.com/TEDI-Design-System/angular/issues/561) ([#571](https://github.com/TEDI-Design-System/angular/issues/571)) ([17322fc](https://github.com/TEDI-Design-System/angular/commit/17322fc02b99e860ec7ea0a59dd6201dbdb293dd))

# [7.1.0-rc.12](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.11...angular-7.1.0-rc.12) (2026-07-28)


### Bug Fixes

* **select,dropdown,popover:** hideOnScroll no longer closes overlay when scrolling its content [#562](https://github.com/TEDI-Design-System/angular/issues/562) ([#567](https://github.com/TEDI-Design-System/angular/issues/567)) ([3120825](https://github.com/TEDI-Design-System/angular/commit/3120825684b14799ce11c66e7be393679631c143))

# [7.1.0-rc.11](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.10...angular-7.1.0-rc.11) (2026-07-23)


### Bug Fixes

* **text-field:** support bare disabled attribute via booleanAttribute transform [#558](https://github.com/TEDI-Design-System/angular/issues/558) ([#559](https://github.com/TEDI-Design-System/angular/issues/559)) ([fad56f8](https://github.com/TEDI-Design-System/angular/commit/fad56f8f57915fb7f4b785c248f7c4a5e24d7f43))

# [7.1.0-rc.10](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.9...angular-7.1.0-rc.10) (2026-07-23)


### Features

* **label-row,info-tooltip:** new components [#515](https://github.com/TEDI-Design-System/angular/issues/515) ([#525](https://github.com/TEDI-Design-System/angular/issues/525)) ([1e33865](https://github.com/TEDI-Design-System/angular/commit/1e338659344b68e9573e9f5a606839973f948a1e))

# [7.1.0-rc.9](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.8...angular-7.1.0-rc.9) (2026-07-17)


### Bug Fixes

* **table:** scrollable table now scrolls top on page change [#549](https://github.com/TEDI-Design-System/angular/issues/549) ([#550](https://github.com/TEDI-Design-System/angular/issues/550)) ([9771fc3](https://github.com/TEDI-Design-System/angular/commit/9771fc3bfdb10ff2064cf37d50d16704112d0468))

# [7.1.0-rc.8](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.7...angular-7.1.0-rc.8) (2026-07-17)


### Features

* **input-group:** new TEDI-ready component [#18](https://github.com/TEDI-Design-System/angular/issues/18) ([#532](https://github.com/TEDI-Design-System/angular/issues/532)) ([c1728c0](https://github.com/TEDI-Design-System/angular/commit/c1728c03d039ea2f3e2bc463b96641883631cc45))

# [7.1.0-rc.7](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.6...angular-7.1.0-rc.7) (2026-07-15)


### Bug Fixes

* **pagination:** community pagination results rendered twice [#548](https://github.com/TEDI-Design-System/angular/issues/548) ([2ba2bb3](https://github.com/TEDI-Design-System/angular/commit/2ba2bb36b1805dac18adf1c5c929962b7ec7146c))

# [7.1.0-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.5...angular-7.1.0-rc.6) (2026-07-14)


### Bug Fixes

* **dropdown:** skip close on certain events [#544](https://github.com/TEDI-Design-System/angular/issues/544) ([#545](https://github.com/TEDI-Design-System/angular/issues/545)) ([f9be659](https://github.com/TEDI-Design-System/angular/commit/f9be659821097949648c7896a77cc8d116af1169))

# [7.1.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.4...angular-7.1.0-rc.5) (2026-07-10)


### Features

* **breadcrumbs:** new TEDI-ready component [#512](https://github.com/TEDI-Design-System/angular/issues/512) ([#518](https://github.com/TEDI-Design-System/angular/issues/518)) ([6691cd2](https://github.com/TEDI-Design-System/angular/commit/6691cd25a1c93ad286b75a84e65fe212ae089457))

# [7.1.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.3...angular-7.1.0-rc.4) (2026-07-09)


### Bug Fixes

* **textgroup:** label doesn't shrink when width is fixed [#506](https://github.com/TEDI-Design-System/angular/issues/506) ([#531](https://github.com/TEDI-Design-System/angular/issues/531)) ([4e9d713](https://github.com/TEDI-Design-System/angular/commit/4e9d713c6a1d262a9e9748e86422428222568032))

# [7.1.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.2...angular-7.1.0-rc.3) (2026-07-09)


### Features

* **popover:** add Header popover variant under Popover [#442](https://github.com/TEDI-Design-System/angular/issues/442) ([#523](https://github.com/TEDI-Design-System/angular/issues/523)) ([a668b55](https://github.com/TEDI-Design-System/angular/commit/a668b55d9e89a976c571ba62f269cfe914392aa5))
* **slider:** new TEDI-ready component [#3](https://github.com/TEDI-Design-System/angular/issues/3) ([#526](https://github.com/TEDI-Design-System/angular/issues/526)) ([d2bf13a](https://github.com/TEDI-Design-System/angular/commit/d2bf13accf86184d71b80ece7e8f8ef44e9c5a1f))

# [7.1.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-7.1.0-rc.1...angular-7.1.0-rc.2) (2026-07-07)


### Features

* **header:** add Header top [#311](https://github.com/TEDI-Design-System/angular/issues/311) ([#504](https://github.com/TEDI-Design-System/angular/issues/504)) ([1e2eff2](https://github.com/TEDI-Design-System/angular/commit/1e2eff22bd8752332f6b50705f7e42c0c6bc625b))

# [7.1.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-7.0.1...angular-7.1.0-rc.1) (2026-07-06)


### Features

* **info-button:** focus ring offset reduced [#517](https://github.com/TEDI-Design-System/angular/issues/517) ([#521](https://github.com/TEDI-Design-System/angular/issues/521)) ([b7d06d3](https://github.com/TEDI-Design-System/angular/commit/b7d06d3b81ba3d3936a6d6f20b03f646ee41f20b))

## [7.0.1](https://github.com/TEDI-Design-System/angular/compare/angular-7.0.0...angular-7.0.1) (2026-07-03)


### Bug Fixes

* **popover:** nested overlay close doesn't dismiss parent [#519](https://github.com/TEDI-Design-System/angular/issues/519) ([94bddb6](https://github.com/TEDI-Design-System/angular/commit/94bddb638d44a1b5ebed1273af656a52d3da0055))
* **popover:** nested overlay close doesn't dismiss parent [#519](https://github.com/TEDI-Design-System/angular/issues/519) ([0d80a47](https://github.com/TEDI-Design-System/angular/commit/0d80a4786fdfe603015134150944c896f063b789))

# [7.0.0](https://github.com/TEDI-Design-System/angular/compare/angular-6.4.0...angular-7.0.0) (2026-07-02)


### Bug Fixes

* **date-field,date-picker:** resolved conflict with formcontrol [#494](https://github.com/TEDI-Design-System/angular/issues/494) ([#501](https://github.com/TEDI-Design-System/angular/issues/501)) ([7721071](https://github.com/TEDI-Design-System/angular/commit/7721071204cbd0b7009720925e3be84046d451ad))
* **dropdown:** overridden browser-default padding on dropdown-content [#498](https://github.com/TEDI-Design-System/angular/issues/498) ([#499](https://github.com/TEDI-Design-System/angular/issues/499)) ([1219cde](https://github.com/TEDI-Design-System/angular/commit/1219cde830ecb55e978870994b46bfda24b0e051))
* **icon:** size input now works inside buttons and links [#435](https://github.com/TEDI-Design-System/angular/issues/435) ([#497](https://github.com/TEDI-Design-System/angular/issues/497)) ([e2b6a70](https://github.com/TEDI-Design-System/angular/commit/e2b6a701cd928827d4ed68931cca4de2b9a03042))
* **table:** state is correctly forwarded + added state docs [#477](https://github.com/TEDI-Design-System/angular/issues/477) ([#478](https://github.com/TEDI-Design-System/angular/issues/478)) ([9282b60](https://github.com/TEDI-Design-System/angular/commit/9282b60e2c984a619d50594b3b02285b196001eb))


### Features

* **accordion:** fix mobile examples, add new inputs and stories [#467](https://github.com/TEDI-Design-System/angular/issues/467) ([#483](https://github.com/TEDI-Design-System/angular/issues/483)) ([c45e3e7](https://github.com/TEDI-Design-System/angular/commit/c45e3e7bdee1dc244bf1b6d5a57458f516e7dc6a))
* Added angular v22 support [#466](https://github.com/TEDI-Design-System/angular/issues/466) ([#476](https://github.com/TEDI-Design-System/angular/issues/476)) ([36b1266](https://github.com/TEDI-Design-System/angular/commit/36b12666ffbbb9a51d58cc57559581b3aaf31588))
* **alert:** add tedi-alert-action slot [#460](https://github.com/TEDI-Design-System/angular/issues/460) ([#461](https://github.com/TEDI-Design-System/angular/issues/461)) ([ca8fc86](https://github.com/TEDI-Design-System/angular/commit/ca8fc86447979044e973e9423459faf765a707a8))
* **alert:** Added small size [#502](https://github.com/TEDI-Design-System/angular/issues/502) ([#503](https://github.com/TEDI-Design-System/angular/issues/503)) ([c6bd5aa](https://github.com/TEDI-Design-System/angular/commit/c6bd5aa028dee0da175982d208bbc16c91cfbbc7))
* **button-group:** new tedi-ready component [#9](https://github.com/TEDI-Design-System/angular/issues/9) ([#450](https://github.com/TEDI-Design-System/angular/issues/450)) ([37a4d3b](https://github.com/TEDI-Design-System/angular/commit/37a4d3b5c4f3d031634b56298a70596aebe34f64))
* **card,card-button,timeline-card:** new tedi-ready components [#453](https://github.com/TEDI-Design-System/angular/issues/453) ([#479](https://github.com/TEDI-Design-System/angular/issues/479)) ([7c13043](https://github.com/TEDI-Design-System/angular/commit/7c13043bca246e241bd381f8444bb9670a9413e7))
* **date-field,calendar:** calendar tedi-ready [#6](https://github.com/TEDI-Design-System/angular/issues/6) ([#443](https://github.com/TEDI-Design-System/angular/issues/443)) ([467271a](https://github.com/TEDI-Design-System/angular/commit/467271a16b943501115547695be45131f9256246))
* **dropdown:** Added support for wrapped buttons [#468](https://github.com/TEDI-Design-System/angular/issues/468) ([#469](https://github.com/TEDI-Design-System/angular/issues/469)) ([056340a](https://github.com/TEDI-Design-System/angular/commit/056340adadfa6c3cae22ce18f1911f529d2892a6))
* **ellipsis:** new tedi-ready component [#472](https://github.com/TEDI-Design-System/angular/issues/472) ([#475](https://github.com/TEDI-Design-System/angular/issues/475)) ([a38d594](https://github.com/TEDI-Design-System/angular/commit/a38d5945f3a598cbbe669693fc7fc52702279fa3))
* **float-ui:** replaced float-ui usage in relevant components [#380](https://github.com/TEDI-Design-System/angular/issues/380) ([#401](https://github.com/TEDI-Design-System/angular/issues/401)) ([7aee67b](https://github.com/TEDI-Design-System/angular/commit/7aee67bfb1b5dad13b756540282a242ff3770e6a))
* **header:** update Header component against Figma [#312](https://github.com/TEDI-Design-System/angular/issues/312) ([#440](https://github.com/TEDI-Design-System/angular/issues/440)) ([81b1c18](https://github.com/TEDI-Design-System/angular/commit/81b1c1875dc1506d7135f63f0fcaf104957f54b5))
* **info-button:** added inverted variant [#236](https://github.com/TEDI-Design-System/angular/issues/236) ([#496](https://github.com/TEDI-Design-System/angular/issues/496)) ([0a67fa8](https://github.com/TEDI-Design-System/angular/commit/0a67fa87824be62e0726e3873c83843457194eff))
* **pagination:** tedi-ready component [#446](https://github.com/TEDI-Design-System/angular/issues/446) ([#447](https://github.com/TEDI-Design-System/angular/issues/447)) ([47af78b](https://github.com/TEDI-Design-System/angular/commit/47af78bcaf990aa874a9f9812d60c53e72352dd3))
* **progressbar,attachment:** new tedi-ready components [#253](https://github.com/TEDI-Design-System/angular/issues/253) ([#451](https://github.com/TEDI-Design-System/angular/issues/451)) ([b2b9b5b](https://github.com/TEDI-Design-System/angular/commit/b2b9b5b47b33c19b5efcd719d79409d606aff573)), closes [#482](https://github.com/TEDI-Design-System/angular/issues/482)
* **select:** added tooltip, ariaLabelledby, ariaLabel [#508](https://github.com/TEDI-Design-System/angular/issues/508) ([#509](https://github.com/TEDI-Design-System/angular/issues/509)) ([0ee3572](https://github.com/TEDI-Design-System/angular/commit/0ee35721729f6e3ae7c606e6d2913c0afdd0898e))
* **table:** added new features [#480](https://github.com/TEDI-Design-System/angular/issues/480) ([#485](https://github.com/TEDI-Design-System/angular/issues/485)) ([1ca8a2d](https://github.com/TEDI-Design-System/angular/commit/1ca8a2da9deb615ece8d89a1b09276177ef97c2c))
* **table:** added selectedRowHighlight input and updated stories [#445](https://github.com/TEDI-Design-System/angular/issues/445) ([c7aeb1b](https://github.com/TEDI-Design-System/angular/commit/c7aeb1bd7cece79c0654879020cd6ea2f3abebb9))
* **table:** behavioural improvements [#470](https://github.com/TEDI-Design-System/angular/issues/470) ([#473](https://github.com/TEDI-Design-System/angular/issues/473)) ([098a616](https://github.com/TEDI-Design-System/angular/commit/098a61656d11238deb59550c1e37ec0ea9e3f960))
* **table:** new tedi-ready component [#445](https://github.com/TEDI-Design-System/angular/issues/445) ([#448](https://github.com/TEDI-Design-System/angular/issues/448)) ([2d9480e](https://github.com/TEDI-Design-System/angular/commit/2d9480e2de4733f3a7352a204c9125923dcc478d))
* **tabs:** new tedi-ready component [#14](https://github.com/TEDI-Design-System/angular/issues/14) ([#481](https://github.com/TEDI-Design-System/angular/issues/481)) ([5f37a32](https://github.com/TEDI-Design-System/angular/commit/5f37a32b73bf34e0b76ce4228aaec84d010bc6cf))
* **time-field,time-picker,scroll-fade:** new tedi-ready components [#374](https://github.com/TEDI-Design-System/angular/issues/374) ([#397](https://github.com/TEDI-Design-System/angular/issues/397)) ([0040e62](https://github.com/TEDI-Design-System/angular/commit/0040e621f55310c6b4909d92d5787766c39f00c6))


### BREAKING CHANGES

* **icon:** button and link icon size changed, tedi-icon--size-* overrides no longer work

# [7.0.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-7.0.0-rc.4...angular-7.0.0-rc.5) (2026-07-01)


### Features

* **select:** added tooltip, ariaLabelledby, ariaLabel [#508](https://github.com/TEDI-Design-System/angular/issues/508) ([#509](https://github.com/TEDI-Design-System/angular/issues/509)) ([0ee3572](https://github.com/TEDI-Design-System/angular/commit/0ee35721729f6e3ae7c606e6d2913c0afdd0898e))

# [7.0.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-7.0.0-rc.3...angular-7.0.0-rc.4) (2026-07-01)


### Features

* **accordion:** fix mobile examples, add new inputs and stories [#467](https://github.com/TEDI-Design-System/angular/issues/467) ([#483](https://github.com/TEDI-Design-System/angular/issues/483)) ([c45e3e7](https://github.com/TEDI-Design-System/angular/commit/c45e3e7bdee1dc244bf1b6d5a57458f516e7dc6a))

# [7.0.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-7.0.0-rc.2...angular-7.0.0-rc.3) (2026-07-01)


### Features

* **alert:** Added small size [#502](https://github.com/TEDI-Design-System/angular/issues/502) ([#503](https://github.com/TEDI-Design-System/angular/issues/503)) ([c6bd5aa](https://github.com/TEDI-Design-System/angular/commit/c6bd5aa028dee0da175982d208bbc16c91cfbbc7))
* **info-button:** added inverted variant [#236](https://github.com/TEDI-Design-System/angular/issues/236) ([#496](https://github.com/TEDI-Design-System/angular/issues/496)) ([0a67fa8](https://github.com/TEDI-Design-System/angular/commit/0a67fa87824be62e0726e3873c83843457194eff))

# [7.0.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-7.0.0-rc.1...angular-7.0.0-rc.2) (2026-06-30)


### Features

* **tabs:** new tedi-ready component [#14](https://github.com/TEDI-Design-System/angular/issues/14) ([#481](https://github.com/TEDI-Design-System/angular/issues/481)) ([5f37a32](https://github.com/TEDI-Design-System/angular/commit/5f37a32b73bf34e0b76ce4228aaec84d010bc6cf))

# [7.0.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.19...angular-7.0.0-rc.1) (2026-06-30)


### Bug Fixes

* **icon:** size input now works inside buttons and links [#435](https://github.com/TEDI-Design-System/angular/issues/435) ([#497](https://github.com/TEDI-Design-System/angular/issues/497)) ([e2b6a70](https://github.com/TEDI-Design-System/angular/commit/e2b6a701cd928827d4ed68931cca4de2b9a03042))


### BREAKING CHANGES

* **icon:** button and link icon size changed, tedi-icon--size-* overrides no longer work

# [6.5.0-rc.19](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.18...angular-6.5.0-rc.19) (2026-06-26)


### Bug Fixes

* **date-field,date-picker:** resolved conflict with formcontrol [#494](https://github.com/TEDI-Design-System/angular/issues/494) ([#501](https://github.com/TEDI-Design-System/angular/issues/501)) ([7721071](https://github.com/TEDI-Design-System/angular/commit/7721071204cbd0b7009720925e3be84046d451ad))

# [6.5.0-rc.18](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.17...angular-6.5.0-rc.18) (2026-06-26)


### Features

* **date-field,calendar:** calendar tedi-ready [#6](https://github.com/TEDI-Design-System/angular/issues/6) ([#443](https://github.com/TEDI-Design-System/angular/issues/443)) ([467271a](https://github.com/TEDI-Design-System/angular/commit/467271a16b943501115547695be45131f9256246))

# [6.5.0-rc.17](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.16...angular-6.5.0-rc.17) (2026-06-26)


### Bug Fixes

* **dropdown:** overridden browser-default padding on dropdown-content [#498](https://github.com/TEDI-Design-System/angular/issues/498) ([#499](https://github.com/TEDI-Design-System/angular/issues/499)) ([1219cde](https://github.com/TEDI-Design-System/angular/commit/1219cde830ecb55e978870994b46bfda24b0e051))

# [6.5.0-rc.16](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.15...angular-6.5.0-rc.16) (2026-06-25)


### Features

* **table:** added new features [#480](https://github.com/TEDI-Design-System/angular/issues/480) ([#485](https://github.com/TEDI-Design-System/angular/issues/485)) ([1ca8a2d](https://github.com/TEDI-Design-System/angular/commit/1ca8a2da9deb615ece8d89a1b09276177ef97c2c))

# [6.5.0-rc.15](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.14...angular-6.5.0-rc.15) (2026-06-25)


### Features

* **header:** update Header component against Figma [#312](https://github.com/TEDI-Design-System/angular/issues/312) ([#440](https://github.com/TEDI-Design-System/angular/issues/440)) ([81b1c18](https://github.com/TEDI-Design-System/angular/commit/81b1c1875dc1506d7135f63f0fcaf104957f54b5))

# [6.5.0-rc.14](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.13...angular-6.5.0-rc.14) (2026-06-19)


### Features

* **button-group:** new tedi-ready component [#9](https://github.com/TEDI-Design-System/angular/issues/9) ([#450](https://github.com/TEDI-Design-System/angular/issues/450)) ([37a4d3b](https://github.com/TEDI-Design-System/angular/commit/37a4d3b5c4f3d031634b56298a70596aebe34f64))

# [6.5.0-rc.13](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.12...angular-6.5.0-rc.13) (2026-06-18)


### Features

* **alert:** add tedi-alert-action slot [#460](https://github.com/TEDI-Design-System/angular/issues/460) ([#461](https://github.com/TEDI-Design-System/angular/issues/461)) ([ca8fc86](https://github.com/TEDI-Design-System/angular/commit/ca8fc86447979044e973e9423459faf765a707a8))

# [6.5.0-rc.12](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.11...angular-6.5.0-rc.12) (2026-06-17)


### Features

* **card,card-button,timeline-card:** new tedi-ready components [#453](https://github.com/TEDI-Design-System/angular/issues/453) ([#479](https://github.com/TEDI-Design-System/angular/issues/479)) ([7c13043](https://github.com/TEDI-Design-System/angular/commit/7c13043bca246e241bd381f8444bb9670a9413e7))

# [6.5.0-rc.11](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.10...angular-6.5.0-rc.11) (2026-06-17)


### Features

* **progressbar,attachment:** new tedi-ready components [#253](https://github.com/TEDI-Design-System/angular/issues/253) ([#451](https://github.com/TEDI-Design-System/angular/issues/451)) ([b2b9b5b](https://github.com/TEDI-Design-System/angular/commit/b2b9b5b47b33c19b5efcd719d79409d606aff573)), closes [#482](https://github.com/TEDI-Design-System/angular/issues/482)

# [6.5.0-rc.10](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.9...angular-6.5.0-rc.10) (2026-06-11)


### Features

* **float-ui:** replaced float-ui usage in relevant components [#380](https://github.com/TEDI-Design-System/angular/issues/380) ([#401](https://github.com/TEDI-Design-System/angular/issues/401)) ([7aee67b](https://github.com/TEDI-Design-System/angular/commit/7aee67bfb1b5dad13b756540282a242ff3770e6a))

# [6.5.0-rc.9](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.8...angular-6.5.0-rc.9) (2026-06-10)


### Features

* Added angular v22 support [#466](https://github.com/TEDI-Design-System/angular/issues/466) ([#476](https://github.com/TEDI-Design-System/angular/issues/476)) ([36b1266](https://github.com/TEDI-Design-System/angular/commit/36b12666ffbbb9a51d58cc57559581b3aaf31588))

# [6.5.0-rc.8](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.7...angular-6.5.0-rc.8) (2026-06-10)


### Bug Fixes

* **table:** state is correctly forwarded + added state docs [#477](https://github.com/TEDI-Design-System/angular/issues/477) ([#478](https://github.com/TEDI-Design-System/angular/issues/478)) ([9282b60](https://github.com/TEDI-Design-System/angular/commit/9282b60e2c984a619d50594b3b02285b196001eb))

# [6.5.0-rc.7](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.6...angular-6.5.0-rc.7) (2026-06-10)


### Features

* **ellipsis:** new tedi-ready component [#472](https://github.com/TEDI-Design-System/angular/issues/472) ([#475](https://github.com/TEDI-Design-System/angular/issues/475)) ([a38d594](https://github.com/TEDI-Design-System/angular/commit/a38d5945f3a598cbbe669693fc7fc52702279fa3))

# [6.5.0-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.5...angular-6.5.0-rc.6) (2026-06-09)


### Features

* **table:** behavioural improvements [#470](https://github.com/TEDI-Design-System/angular/issues/470) ([#473](https://github.com/TEDI-Design-System/angular/issues/473)) ([098a616](https://github.com/TEDI-Design-System/angular/commit/098a61656d11238deb59550c1e37ec0ea9e3f960))

# [6.5.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.4...angular-6.5.0-rc.5) (2026-06-09)


### Features

* **dropdown:** Added support for wrapped buttons [#468](https://github.com/TEDI-Design-System/angular/issues/468) ([#469](https://github.com/TEDI-Design-System/angular/issues/469)) ([056340a](https://github.com/TEDI-Design-System/angular/commit/056340adadfa6c3cae22ce18f1911f529d2892a6))

# [6.5.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.3...angular-6.5.0-rc.4) (2026-06-05)


### Features

* **time-field,time-picker,scroll-fade:** new tedi-ready components [#374](https://github.com/TEDI-Design-System/angular/issues/374) ([#397](https://github.com/TEDI-Design-System/angular/issues/397)) ([0040e62](https://github.com/TEDI-Design-System/angular/commit/0040e621f55310c6b4909d92d5787766c39f00c6))

# [6.5.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.2...angular-6.5.0-rc.3) (2026-06-05)


### Features

* **table:** added selectedRowHighlight input and updated stories [#445](https://github.com/TEDI-Design-System/angular/issues/445) ([c7aeb1b](https://github.com/TEDI-Design-System/angular/commit/c7aeb1bd7cece79c0654879020cd6ea2f3abebb9))

# [6.5.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-6.5.0-rc.1...angular-6.5.0-rc.2) (2026-06-04)


### Features

* **table:** new tedi-ready component [#445](https://github.com/TEDI-Design-System/angular/issues/445) ([#448](https://github.com/TEDI-Design-System/angular/issues/448)) ([2d9480e](https://github.com/TEDI-Design-System/angular/commit/2d9480e2de4733f3a7352a204c9125923dcc478d))

# [6.5.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-6.4.0...angular-6.5.0-rc.1) (2026-06-03)


### Features

* **pagination:** tedi-ready component [#446](https://github.com/TEDI-Design-System/angular/issues/446) ([#447](https://github.com/TEDI-Design-System/angular/issues/447)) ([47af78b](https://github.com/TEDI-Design-System/angular/commit/47af78bcaf990aa874a9f9812d60c53e72352dd3))

# [6.4.0](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.1...angular-6.4.0) (2026-05-28)


### Bug Fixes

* **alert:** renamed error to danger in storybook type options array [#438](https://github.com/TEDI-Design-System/angular/issues/438) ([#444](https://github.com/TEDI-Design-System/angular/issues/444)) ([23acf9c](https://github.com/TEDI-Design-System/angular/commit/23acf9c3d3a4bb67f80ed06beccbb31010cc7e61))
* **collapse:** add button type to prevent form submission [#434](https://github.com/TEDI-Design-System/angular/issues/434) ([#441](https://github.com/TEDI-Design-System/angular/issues/441)) ([2e13aef](https://github.com/TEDI-Design-System/angular/commit/2e13aefdd60145b58b2e1053b09fa89a9a1a391c))


### Features

* **accordion:** separate header and content [#406](https://github.com/TEDI-Design-System/angular/issues/406) ([#420](https://github.com/TEDI-Design-System/angular/issues/420)) ([37e3127](https://github.com/TEDI-Design-System/angular/commit/37e3127e42b9d803bf42201b81b5bc25e4b917b1))
* **filter,status-indicator:** new filter component, status-indicator [#329](https://github.com/TEDI-Design-System/angular/issues/329) ([#396](https://github.com/TEDI-Design-System/angular/issues/396)) ([99e93b3](https://github.com/TEDI-Design-System/angular/commit/99e93b37830a89ea24fc45b706e09ec677433e80)), closes [#222](https://github.com/TEDI-Design-System/angular/issues/222) [#222](https://github.com/TEDI-Design-System/angular/issues/222) [#222](https://github.com/TEDI-Design-System/angular/issues/222) [#7](https://github.com/TEDI-Design-System/angular/issues/7) [#7](https://github.com/TEDI-Design-System/angular/issues/7) [#222](https://github.com/TEDI-Design-System/angular/issues/222) [#222](https://github.com/TEDI-Design-System/angular/issues/222)
* **horizontal-stepper:** fixes from review [#405](https://github.com/TEDI-Design-System/angular/issues/405) ([5a9d803](https://github.com/TEDI-Design-System/angular/commit/5a9d8035bf4bed2c45abb069ea1cfd972c6c28b3))
* **horizontal-stepper:** new TEDI-ready component [#405](https://github.com/TEDI-Design-System/angular/issues/405) ([a7d6282](https://github.com/TEDI-Design-System/angular/commit/a7d6282b6ae8d9bed331d96f859e5f4a7aec10db))
* **horizontal-stepper:** new TEDI-ready component [#405](https://github.com/TEDI-Design-System/angular/issues/405) ([#437](https://github.com/TEDI-Design-System/angular/issues/437)) ([eec1733](https://github.com/TEDI-Design-System/angular/commit/eec1733fd6f5da20789ce3f853bd5d7f29f13455))
* **select:** added clearSearchOnSelect input and some useful outputs [#439](https://github.com/TEDI-Design-System/angular/issues/439) ([#449](https://github.com/TEDI-Design-System/angular/issues/449)) ([37a7325](https://github.com/TEDI-Design-System/angular/commit/37a73256079811b113db9ab8f814211d58e0292a))


### Reverts

* **horizontal-stepper:** undo premature rc commits [#405](https://github.com/TEDI-Design-System/angular/issues/405) ([#436](https://github.com/TEDI-Design-System/angular/issues/436)) ([a575670](https://github.com/TEDI-Design-System/angular/commit/a57567051e7a522ab1e691b46c5ef4d52f599f0f))

# [6.4.0-rc.7](https://github.com/TEDI-Design-System/angular/compare/angular-6.4.0-rc.6...angular-6.4.0-rc.7) (2026-05-27)


### Features

* **select:** added clearSearchOnSelect input and some useful outputs [#439](https://github.com/TEDI-Design-System/angular/issues/439) ([#449](https://github.com/TEDI-Design-System/angular/issues/449)) ([37a7325](https://github.com/TEDI-Design-System/angular/commit/37a73256079811b113db9ab8f814211d58e0292a))

# [6.4.0-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-6.4.0-rc.5...angular-6.4.0-rc.6) (2026-05-22)


### Features

* **horizontal-stepper:** new TEDI-ready component [#405](https://github.com/TEDI-Design-System/angular/issues/405) ([#437](https://github.com/TEDI-Design-System/angular/issues/437)) ([eec1733](https://github.com/TEDI-Design-System/angular/commit/eec1733fd6f5da20789ce3f853bd5d7f29f13455))

# [6.4.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-6.4.0-rc.4...angular-6.4.0-rc.5) (2026-05-22)


### Features

* **filter,status-indicator:** new filter component, status-indicator [#329](https://github.com/TEDI-Design-System/angular/issues/329) ([#396](https://github.com/TEDI-Design-System/angular/issues/396)) ([99e93b3](https://github.com/TEDI-Design-System/angular/commit/99e93b37830a89ea24fc45b706e09ec677433e80)), closes [#222](https://github.com/TEDI-Design-System/angular/issues/222) [#222](https://github.com/TEDI-Design-System/angular/issues/222) [#222](https://github.com/TEDI-Design-System/angular/issues/222) [#7](https://github.com/TEDI-Design-System/angular/issues/7) [#7](https://github.com/TEDI-Design-System/angular/issues/7) [#222](https://github.com/TEDI-Design-System/angular/issues/222) [#222](https://github.com/TEDI-Design-System/angular/issues/222)

# [6.4.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-6.4.0-rc.3...angular-6.4.0-rc.4) (2026-05-20)


### Bug Fixes

* **alert:** renamed error to danger in storybook type options array [#438](https://github.com/TEDI-Design-System/angular/issues/438) ([#444](https://github.com/TEDI-Design-System/angular/issues/444)) ([23acf9c](https://github.com/TEDI-Design-System/angular/commit/23acf9c3d3a4bb67f80ed06beccbb31010cc7e61))

# [6.4.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-6.4.0-rc.2...angular-6.4.0-rc.3) (2026-05-18)


### Bug Fixes

* **collapse:** add button type to prevent form submission [#434](https://github.com/TEDI-Design-System/angular/issues/434) ([#441](https://github.com/TEDI-Design-System/angular/issues/441)) ([2e13aef](https://github.com/TEDI-Design-System/angular/commit/2e13aefdd60145b58b2e1053b09fa89a9a1a391c))


### Reverts

* **horizontal-stepper:** undo premature rc commits [#405](https://github.com/TEDI-Design-System/angular/issues/405) ([#436](https://github.com/TEDI-Design-System/angular/issues/436)) ([a575670](https://github.com/TEDI-Design-System/angular/commit/a57567051e7a522ab1e691b46c5ef4d52f599f0f))

# [6.4.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-6.4.0-rc.1...angular-6.4.0-rc.2) (2026-05-08)


### Features

* **horizontal-stepper:** fixes from review [#405](https://github.com/TEDI-Design-System/angular/issues/405) ([5a9d803](https://github.com/TEDI-Design-System/angular/commit/5a9d8035bf4bed2c45abb069ea1cfd972c6c28b3))
* **horizontal-stepper:** new TEDI-ready component [#405](https://github.com/TEDI-Design-System/angular/issues/405) ([a7d6282](https://github.com/TEDI-Design-System/angular/commit/a7d6282b6ae8d9bed331d96f859e5f4a7aec10db))

# [6.4.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.1...angular-6.4.0-rc.1) (2026-05-07)


### Features

* **accordion:** separate header and content [#406](https://github.com/TEDI-Design-System/angular/issues/406) ([#420](https://github.com/TEDI-Design-System/angular/issues/420)) ([37e3127](https://github.com/TEDI-Design-System/angular/commit/37e3127e42b9d803bf42201b81b5bc25e4b917b1))

## [6.3.1](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0...angular-6.3.1) (2026-05-04)


### Bug Fixes

* **select:** clear placeholder on value select [#432](https://github.com/TEDI-Design-System/angular/issues/432) ([#433](https://github.com/TEDI-Design-System/angular/issues/433)) ([f87ef36](https://github.com/TEDI-Design-System/angular/commit/f87ef36eaf412055ccbcdbefee047d59813a8347))

# [6.3.0](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.1...angular-6.3.0) (2026-04-29)


### Bug Fixes

* **button:** fixed invalid padding being set for neutral buttons [#383](https://github.com/TEDI-Design-System/angular/issues/383) ([#391](https://github.com/TEDI-Design-System/angular/issues/391)) ([426d231](https://github.com/TEDI-Design-System/angular/commit/426d231009e00f8d79145df2f546d470edc8c678))
* **general:** update core version [#418](https://github.com/TEDI-Design-System/angular/issues/418) ([#419](https://github.com/TEDI-Design-System/angular/issues/419)) ([aa5cef7](https://github.com/TEDI-Design-System/angular/commit/aa5cef748a2470c9e2cedd16021ecac836dff2c5))
* **modal:** added custom class to modal close button [#409](https://github.com/TEDI-Design-System/angular/issues/409) ([#411](https://github.com/TEDI-Design-System/angular/issues/411)) ([e81fa01](https://github.com/TEDI-Design-System/angular/commit/e81fa01ca3f59b97cb57809556d4398ece34e5ff))
* **text-field:** fix circular dependency issue when using with reactive forms [#382](https://github.com/TEDI-Design-System/angular/issues/382) ([#392](https://github.com/TEDI-Design-System/angular/issues/392)) ([89cf3f0](https://github.com/TEDI-Design-System/angular/commit/89cf3f01bd4091eaa5300f8bb8f800c56d45fe58))
* **text-field:** fix disabled state tracking [#421](https://github.com/TEDI-Design-System/angular/issues/421) ([#422](https://github.com/TEDI-Design-System/angular/issues/422)) ([39db9ca](https://github.com/TEDI-Design-System/angular/commit/39db9ca4af1daad885deabb1ad3f052efc3fd397))
* **variables:** update core version, fix variable names [#400](https://github.com/TEDI-Design-System/angular/issues/400) ([#408](https://github.com/TEDI-Design-System/angular/issues/408)) ([05a3153](https://github.com/TEDI-Design-System/angular/commit/05a315316c061f4e73fb0e1d17991afe8c03f030))


### Features

* **accordion:** add clickable and iconPosition props to community accordion header  [#552](https://github.com/TEDI-Design-System/angular/issues/552) ([d4f3251](https://github.com/TEDI-Design-System/angular/commit/d4f3251463420360f1da0a264873c40192cc22fa))
* **checkbox,radio:** added formControl support to groups [#412](https://github.com/TEDI-Design-System/angular/issues/412) ([#413](https://github.com/TEDI-Design-System/angular/issues/413)) ([077be96](https://github.com/TEDI-Design-System/angular/commit/077be96990f4801f07c98359a0d6d775f0180cfb))
* **checkbox:** added checkbox-card variant [#222](https://github.com/TEDI-Design-System/angular/issues/222) ([#378](https://github.com/TEDI-Design-System/angular/issues/378)) ([d04a7d6](https://github.com/TEDI-Design-System/angular/commit/d04a7d626ef8ad2f85c9da4a2fe0c23f3bb4ca9b))
* **icon:** added inherit ColorType [#114](https://github.com/TEDI-Design-System/angular/issues/114) ([#389](https://github.com/TEDI-Design-System/angular/issues/389)) ([37836f4](https://github.com/TEDI-Design-System/angular/commit/37836f470ef481404ccc2bc975c3099073387380))
* **modal:** completed modal tedi-ready development [#223](https://github.com/TEDI-Design-System/angular/issues/223) ([#377](https://github.com/TEDI-Design-System/angular/issues/377)) ([31868b0](https://github.com/TEDI-Design-System/angular/commit/31868b0337377275d0f53b1df74d10599fc60cd4))
* **radio:** new TEDI-ready component [#7](https://github.com/TEDI-Design-System/angular/issues/7) ([#381](https://github.com/TEDI-Design-System/angular/issues/381)) ([37d21ac](https://github.com/TEDI-Design-System/angular/commit/37d21ac42562bc87edbc93e8385123a16137932b))
* **select:** added searchFn, improved dropdown behavior [#403](https://github.com/TEDI-Design-System/angular/issues/403) ([#404](https://github.com/TEDI-Design-System/angular/issues/404)) ([03b13d0](https://github.com/TEDI-Design-System/angular/commit/03b13d0325a31953c6dba0cd4492469d9f607a61))
* **select:** new tedi-ready component [#15](https://github.com/TEDI-Design-System/angular/issues/15) ([#343](https://github.com/TEDI-Design-System/angular/issues/343)) ([56af62c](https://github.com/TEDI-Design-System/angular/commit/56af62c05c621dfb6b3f2f18fd723b6dbe2fff03))

# [6.3.0-rc.15](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.14...angular-6.3.0-rc.15) (2026-04-29)


### Bug Fixes

* **text-field:** fix disabled state tracking [#421](https://github.com/TEDI-Design-System/angular/issues/421) ([#422](https://github.com/TEDI-Design-System/angular/issues/422)) ([39db9ca](https://github.com/TEDI-Design-System/angular/commit/39db9ca4af1daad885deabb1ad3f052efc3fd397))

# [6.3.0-rc.14](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.13...angular-6.3.0-rc.14) (2026-04-28)


### Features

* **checkbox,radio:** added formControl support to groups [#412](https://github.com/TEDI-Design-System/angular/issues/412) ([#413](https://github.com/TEDI-Design-System/angular/issues/413)) ([077be96](https://github.com/TEDI-Design-System/angular/commit/077be96990f4801f07c98359a0d6d775f0180cfb))

# [6.3.0-rc.13](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.12...angular-6.3.0-rc.13) (2026-04-21)


### Bug Fixes

* **general:** update core version [#418](https://github.com/TEDI-Design-System/angular/issues/418) ([#419](https://github.com/TEDI-Design-System/angular/issues/419)) ([aa5cef7](https://github.com/TEDI-Design-System/angular/commit/aa5cef748a2470c9e2cedd16021ecac836dff2c5))

# [6.3.0-rc.12](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.11...angular-6.3.0-rc.12) (2026-04-20)


### Bug Fixes

* **modal:** added custom class to modal close button [#409](https://github.com/TEDI-Design-System/angular/issues/409) ([#411](https://github.com/TEDI-Design-System/angular/issues/411)) ([e81fa01](https://github.com/TEDI-Design-System/angular/commit/e81fa01ca3f59b97cb57809556d4398ece34e5ff))

# [6.3.0-rc.11](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.10...angular-6.3.0-rc.11) (2026-04-17)


### Features

* **select:** added searchFn, improved dropdown behavior [#403](https://github.com/TEDI-Design-System/angular/issues/403) ([#404](https://github.com/TEDI-Design-System/angular/issues/404)) ([03b13d0](https://github.com/TEDI-Design-System/angular/commit/03b13d0325a31953c6dba0cd4492469d9f607a61))

# [6.3.0-rc.10](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.9...angular-6.3.0-rc.10) (2026-04-15)


### Bug Fixes

* **separator:** changed separator dot variable names [#390](https://github.com/TEDI-Design-System/angular/issues/390) ([#398](https://github.com/TEDI-Design-System/angular/issues/398)) ([4f87af8](https://github.com/TEDI-Design-System/angular/commit/4f87af82cadc5ac8c7e31eb440b2b9c83a989abb))

# [6.3.0-rc.9](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.8...angular-6.3.0-rc.9) (2026-04-15)


### Bug Fixes

* **variables:** update core version, fix variable names [#400](https://github.com/TEDI-Design-System/angular/issues/400) ([#408](https://github.com/TEDI-Design-System/angular/issues/408)) ([05a3153](https://github.com/TEDI-Design-System/angular/commit/05a315316c061f4e73fb0e1d17991afe8c03f030))

# [6.3.0-rc.8](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.7...angular-6.3.0-rc.8) (2026-04-13)


### Features

* **radio:** new TEDI-ready component [#7](https://github.com/TEDI-Design-System/angular/issues/7) ([#381](https://github.com/TEDI-Design-System/angular/issues/381)) ([37d21ac](https://github.com/TEDI-Design-System/angular/commit/37d21ac42562bc87edbc93e8385123a16137932b))

# [6.3.0-rc.7](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.6...angular-6.3.0-rc.7) (2026-04-13)


### Features

* **modal:** completed modal tedi-ready development [#223](https://github.com/TEDI-Design-System/angular/issues/223) ([#377](https://github.com/TEDI-Design-System/angular/issues/377)) ([31868b0](https://github.com/TEDI-Design-System/angular/commit/31868b0337377275d0f53b1df74d10599fc60cd4))

## [6.2.1](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0...angular-6.2.1) (2026-04-08)


### Bug Fixes

* **separator:** changed separator dot variable names [#390](https://github.com/TEDI-Design-System/angular/issues/390) ([#398](https://github.com/TEDI-Design-System/angular/issues/398)) ([4f87af8](https://github.com/TEDI-Design-System/angular/commit/4f87af82cadc5ac8c7e31eb440b2b9c83a989abb))

# [6.3.0-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.5...angular-6.3.0-rc.6) (2026-04-13)


### Features

* **checkbox:** added checkbox-card variant [#222](https://github.com/TEDI-Design-System/angular/issues/222) ([#378](https://github.com/TEDI-Design-System/angular/issues/378)) ([d04a7d6](https://github.com/TEDI-Design-System/angular/commit/d04a7d626ef8ad2f85c9da4a2fe0c23f3bb4ca9b))

# [6.3.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.4...angular-6.3.0-rc.5) (2026-04-07)


### Bug Fixes

* **text-field:** fix circular dependency issue when using with reactive forms [#382](https://github.com/TEDI-Design-System/angular/issues/382) ([#392](https://github.com/TEDI-Design-System/angular/issues/392)) ([89cf3f0](https://github.com/TEDI-Design-System/angular/commit/89cf3f01bd4091eaa5300f8bb8f800c56d45fe58))

# [6.3.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.3...angular-6.3.0-rc.4) (2026-04-06)


### Features

* **select:** new tedi-ready component [#15](https://github.com/TEDI-Design-System/angular/issues/15) ([#343](https://github.com/TEDI-Design-System/angular/issues/343)) ([56af62c](https://github.com/TEDI-Design-System/angular/commit/56af62c05c621dfb6b3f2f18fd723b6dbe2fff03))

# [6.3.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.2...angular-6.3.0-rc.3) (2026-04-02)


### Bug Fixes

* **button:** fixed invalid padding being set for neutral buttons [#383](https://github.com/TEDI-Design-System/angular/issues/383) ([#391](https://github.com/TEDI-Design-System/angular/issues/391)) ([426d231](https://github.com/TEDI-Design-System/angular/commit/426d231009e00f8d79145df2f546d470edc8c678))

# [6.3.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-6.3.0-rc.1...angular-6.3.0-rc.2) (2026-04-02)


### Features

* **icon:** added inherit ColorType [#114](https://github.com/TEDI-Design-System/angular/issues/114) ([#389](https://github.com/TEDI-Design-System/angular/issues/389)) ([37836f4](https://github.com/TEDI-Design-System/angular/commit/37836f470ef481404ccc2bc975c3099073387380))

# [6.3.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0...angular-6.3.0-rc.1) (2026-03-26)


### Features

* **accordion:** add clickable and iconPosition props to community accordion header  [#552](https://github.com/TEDI-Design-System/angular/issues/552) ([d4f3251](https://github.com/TEDI-Design-System/angular/commit/d4f3251463420360f1da0a264873c40192cc22fa))

# [6.2.0](https://github.com/TEDI-Design-System/angular/compare/angular-6.1.0...angular-6.2.0) (2026-03-26)


### Bug Fixes

* **card:** fix card padding overrides, add padding to tab content [#184](https://github.com/TEDI-Design-System/angular/issues/184) ([965d32f](https://github.com/TEDI-Design-System/angular/commit/965d32f0c65692933fb5644b6fd5d5706045f64e))
* **carousel:** improved keyboard navigation and SR support [#188](https://github.com/TEDI-Design-System/angular/issues/188) ([#351](https://github.com/TEDI-Design-System/angular/issues/351)) ([245d586](https://github.com/TEDI-Design-System/angular/commit/245d586365cdf58bd9464ac0c5b3657bd2c8a1d4))
* **collapse:** removed bottom margin from closed collapse [#376](https://github.com/TEDI-Design-System/angular/issues/376) ([d11fc62](https://github.com/TEDI-Design-System/angular/commit/d11fc62a4bf457f54748f09b6f47035e19841654))
* **date-picker:** dynamic datepicker position fix [#347](https://github.com/TEDI-Design-System/angular/issues/347) ([#349](https://github.com/TEDI-Design-System/angular/issues/349)) ([f47d51f](https://github.com/TEDI-Design-System/angular/commit/f47d51fd41706739693e43254ac0e3776b40b839))
* **date-picker:** fixed clear button aria-label [#341](https://github.com/TEDI-Design-System/angular/issues/341) ([#345](https://github.com/TEDI-Design-System/angular/issues/345)) ([f2fc6a8](https://github.com/TEDI-Design-System/angular/commit/f2fc6a855cc0a248a2c646590c33c36c442e832b))
* **header:** fixed profile and language dropdown positioning [#354](https://github.com/TEDI-Design-System/angular/issues/354) ([#355](https://github.com/TEDI-Design-System/angular/issues/355)) ([ae49edc](https://github.com/TEDI-Design-System/angular/commit/ae49edc7a0cac52113255e84a82d6e93d0857ff8))
* **header:** replaced missing variable [#367](https://github.com/TEDI-Design-System/angular/issues/367) ([#370](https://github.com/TEDI-Design-System/angular/issues/370)) ([5e63559](https://github.com/TEDI-Design-System/angular/commit/5e63559f4e075732bef7d2f04208c36d393ccbe8))
* **spinner:** fixed rendering on safari and firefox [#360](https://github.com/TEDI-Design-System/angular/issues/360) ([#361](https://github.com/TEDI-Design-System/angular/issues/361)) ([9370134](https://github.com/TEDI-Design-System/angular/commit/9370134646787751ab42af35f5eeadaa5733e96a))
* **text-group:** label width applied to correct element [#23](https://github.com/TEDI-Design-System/angular/issues/23) ([#373](https://github.com/TEDI-Design-System/angular/issues/373)) ([5ceaa9c](https://github.com/TEDI-Design-System/angular/commit/5ceaa9ce8d5fd4ed4c697c11fcdd04c7cf52dc7d))
* **tooltip:** correct event handling on touch devices [#348](https://github.com/TEDI-Design-System/angular/issues/348) ([#350](https://github.com/TEDI-Design-System/angular/issues/350)) ([3d1812e](https://github.com/TEDI-Design-System/angular/commit/3d1812ea234bf473fda820955b526b427e45525a))
* **tooltip:** removed aria-expanded attribute [#319](https://github.com/TEDI-Design-System/angular/issues/319) ([#346](https://github.com/TEDI-Design-System/angular/issues/346)) ([f61ee3c](https://github.com/TEDI-Design-System/angular/commit/f61ee3c61f5cf7964dbc8a6b504924d398f2e415))


### Features

* **accordion:** add accordion tedi-ready component [#262](https://github.com/TEDI-Design-System/angular/issues/262) ([#326](https://github.com/TEDI-Design-System/angular/issues/326)) ([ecdef2f](https://github.com/TEDI-Design-System/angular/commit/ecdef2f76c039999f8116b4df68426f6e46b080d))
* **accordion:** change accordion item opened signal to model [#552](https://github.com/TEDI-Design-System/angular/issues/552) ([0680ccb](https://github.com/TEDI-Design-System/angular/commit/0680ccbc3cd3701101b50571b33991f5886d18fa))
* **accordion:** change text align to start [#552](https://github.com/TEDI-Design-System/angular/issues/552) ([be0ae3e](https://github.com/TEDI-Design-System/angular/commit/be0ae3e3c21796343773bfb9c06bed78dbdc5284))
* **date-picker:** added reactive forms support [#258](https://github.com/TEDI-Design-System/angular/issues/258) ([#353](https://github.com/TEDI-Design-System/angular/issues/353)) ([d80e4ad](https://github.com/TEDI-Design-System/angular/commit/d80e4ad2a8d9229be98fc81c9b3a69907aa78e0c))
* **docs:** added css-utilities documentation [#368](https://github.com/TEDI-Design-System/angular/issues/368) ([#369](https://github.com/TEDI-Design-System/angular/issues/369)) ([cf3abda](https://github.com/TEDI-Design-System/angular/commit/cf3abda1f3a3a1d71044e91c86bd88435e97ae8e))
* **file-dropzone:** change file copying [#860](https://github.com/TEDI-Design-System/angular/issues/860) ([e820ec0](https://github.com/TEDI-Design-System/angular/commit/e820ec047b20fd31dafd83179a4a0634797812a0))
* **status-badge:** add new TEDI-Ready component [#10](https://github.com/TEDI-Design-System/angular/issues/10) ([#340](https://github.com/TEDI-Design-System/angular/issues/340)) ([41e1910](https://github.com/TEDI-Design-System/angular/commit/41e1910714b7e488e99e0abdb407e58e725f263e))
* **tag:** new tedi-ready component [#297](https://github.com/TEDI-Design-System/angular/issues/297) ([#298](https://github.com/TEDI-Design-System/angular/issues/298)) ([caf0293](https://github.com/TEDI-Design-System/angular/commit/caf0293115f73095ab9077ca8f5b62cdad535ecf))
* **text-field:** add TextField Angular TEDI-Ready component [#71](https://github.com/TEDI-Design-System/angular/issues/71) ([#331](https://github.com/TEDI-Design-System/angular/issues/331)) ([7e8ea35](https://github.com/TEDI-Design-System/angular/commit/7e8ea35f87de47ad92c0176e11c44fc671c30f0a))
* **theme-provider:** theme provider changes [#320](https://github.com/TEDI-Design-System/angular/issues/320) ([#342](https://github.com/TEDI-Design-System/angular/issues/342)) ([1df57f9](https://github.com/TEDI-Design-System/angular/commit/1df57f95fbf203b413b9a9bb2c1982d5300c9de3))

# [6.2.0-rc.20](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.19...angular-6.2.0-rc.20) (2026-03-26)


### Bug Fixes

* **collapse:** removed bottom margin from closed collapse [#376](https://github.com/TEDI-Design-System/angular/issues/376) ([d11fc62](https://github.com/TEDI-Design-System/angular/commit/d11fc62a4bf457f54748f09b6f47035e19841654))

# [6.2.0-rc.19](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.18...angular-6.2.0-rc.19) (2026-03-24)


### Features

* **file-dropzone:** change file copying [#860](https://github.com/TEDI-Design-System/angular/issues/860) ([e820ec0](https://github.com/TEDI-Design-System/angular/commit/e820ec047b20fd31dafd83179a4a0634797812a0))

# [6.2.0-rc.18](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.17...angular-6.2.0-rc.18) (2026-03-23)


### Bug Fixes

* **text-group:** label width applied to correct element [#23](https://github.com/TEDI-Design-System/angular/issues/23) ([#373](https://github.com/TEDI-Design-System/angular/issues/373)) ([5ceaa9c](https://github.com/TEDI-Design-System/angular/commit/5ceaa9ce8d5fd4ed4c697c11fcdd04c7cf52dc7d))

# [6.2.0-rc.17](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.16...angular-6.2.0-rc.17) (2026-03-20)


### Bug Fixes

* **header:** replaced missing variable [#367](https://github.com/TEDI-Design-System/angular/issues/367) ([#370](https://github.com/TEDI-Design-System/angular/issues/370)) ([5e63559](https://github.com/TEDI-Design-System/angular/commit/5e63559f4e075732bef7d2f04208c36d393ccbe8))

# [6.2.0-rc.16](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.15...angular-6.2.0-rc.16) (2026-03-20)


### Features

* **docs:** added css-utilities documentation [#368](https://github.com/TEDI-Design-System/angular/issues/368) ([#369](https://github.com/TEDI-Design-System/angular/issues/369)) ([cf3abda](https://github.com/TEDI-Design-System/angular/commit/cf3abda1f3a3a1d71044e91c86bd88435e97ae8e))

# [6.2.0-rc.15](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.14...angular-6.2.0-rc.15) (2026-03-19)


### Features

* **accordion:** change text align to start [#552](https://github.com/TEDI-Design-System/angular/issues/552) ([be0ae3e](https://github.com/TEDI-Design-System/angular/commit/be0ae3e3c21796343773bfb9c06bed78dbdc5284))

# [6.2.0-rc.14](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.13...angular-6.2.0-rc.14) (2026-03-18)


### Bug Fixes

* **card:** fix card padding overrides, add padding to tab content [#184](https://github.com/TEDI-Design-System/angular/issues/184) ([965d32f](https://github.com/TEDI-Design-System/angular/commit/965d32f0c65692933fb5644b6fd5d5706045f64e))

# [6.2.0-rc.13](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.12...angular-6.2.0-rc.13) (2026-03-18)


### Features

* **text-field:** add TextField Angular TEDI-Ready component [#71](https://github.com/TEDI-Design-System/angular/issues/71) ([#331](https://github.com/TEDI-Design-System/angular/issues/331)) ([7e8ea35](https://github.com/TEDI-Design-System/angular/commit/7e8ea35f87de47ad92c0176e11c44fc671c30f0a))

# [6.2.0-rc.12](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.11...angular-6.2.0-rc.12) (2026-03-18)


### Features

* **accordion:** add accordion tedi-ready component [#262](https://github.com/TEDI-Design-System/angular/issues/262) ([#326](https://github.com/TEDI-Design-System/angular/issues/326)) ([ecdef2f](https://github.com/TEDI-Design-System/angular/commit/ecdef2f76c039999f8116b4df68426f6e46b080d))

# [6.2.0-rc.11](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.10...angular-6.2.0-rc.11) (2026-03-17)


### Bug Fixes

* **spinner:** fixed rendering on safari and firefox [#360](https://github.com/TEDI-Design-System/angular/issues/360) ([#361](https://github.com/TEDI-Design-System/angular/issues/361)) ([9370134](https://github.com/TEDI-Design-System/angular/commit/9370134646787751ab42af35f5eeadaa5733e96a))

# [6.2.0-rc.10](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.9...angular-6.2.0-rc.10) (2026-03-13)


### Features

* **accordion:** change accordion item opened signal to model [#552](https://github.com/TEDI-Design-System/angular/issues/552) ([0680ccb](https://github.com/TEDI-Design-System/angular/commit/0680ccbc3cd3701101b50571b33991f5886d18fa))

# [6.2.0-rc.9](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.8...angular-6.2.0-rc.9) (2026-03-12)


### Bug Fixes

* **header:** fixed profile and language dropdown positioning [#354](https://github.com/TEDI-Design-System/angular/issues/354) ([#355](https://github.com/TEDI-Design-System/angular/issues/355)) ([ae49edc](https://github.com/TEDI-Design-System/angular/commit/ae49edc7a0cac52113255e84a82d6e93d0857ff8))

# [6.2.0-rc.8](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.7...angular-6.2.0-rc.8) (2026-03-11)


### Features

* **date-picker:** added reactive forms support [#258](https://github.com/TEDI-Design-System/angular/issues/258) ([#353](https://github.com/TEDI-Design-System/angular/issues/353)) ([d80e4ad](https://github.com/TEDI-Design-System/angular/commit/d80e4ad2a8d9229be98fc81c9b3a69907aa78e0c))

# [6.2.0-rc.7](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.6...angular-6.2.0-rc.7) (2026-03-11)


### Bug Fixes

* **carousel:** improved keyboard navigation and SR support [#188](https://github.com/TEDI-Design-System/angular/issues/188) ([#351](https://github.com/TEDI-Design-System/angular/issues/351)) ([245d586](https://github.com/TEDI-Design-System/angular/commit/245d586365cdf58bd9464ac0c5b3657bd2c8a1d4))

# [6.2.0-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.5...angular-6.2.0-rc.6) (2026-03-11)


### Features

* **status-badge:** add new TEDI-Ready component [#10](https://github.com/TEDI-Design-System/angular/issues/10) ([#340](https://github.com/TEDI-Design-System/angular/issues/340)) ([41e1910](https://github.com/TEDI-Design-System/angular/commit/41e1910714b7e488e99e0abdb407e58e725f263e))

# [6.2.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.4...angular-6.2.0-rc.5) (2026-03-11)


### Features

* **theme-provider:** theme provider changes [#320](https://github.com/TEDI-Design-System/angular/issues/320) ([#342](https://github.com/TEDI-Design-System/angular/issues/342)) ([1df57f9](https://github.com/TEDI-Design-System/angular/commit/1df57f95fbf203b413b9a9bb2c1982d5300c9de3))

# [6.2.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.3...angular-6.2.0-rc.4) (2026-03-10)


### Bug Fixes

* **date-picker:** dynamic datepicker position fix [#347](https://github.com/TEDI-Design-System/angular/issues/347) ([#349](https://github.com/TEDI-Design-System/angular/issues/349)) ([f47d51f](https://github.com/TEDI-Design-System/angular/commit/f47d51fd41706739693e43254ac0e3776b40b839))
* **tooltip:** correct event handling on touch devices [#348](https://github.com/TEDI-Design-System/angular/issues/348) ([#350](https://github.com/TEDI-Design-System/angular/issues/350)) ([3d1812e](https://github.com/TEDI-Design-System/angular/commit/3d1812ea234bf473fda820955b526b427e45525a))

# [6.2.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.2...angular-6.2.0-rc.3) (2026-03-10)


### Bug Fixes

* **date-picker:** fixed clear button aria-label [#341](https://github.com/TEDI-Design-System/angular/issues/341) ([#345](https://github.com/TEDI-Design-System/angular/issues/345)) ([f2fc6a8](https://github.com/TEDI-Design-System/angular/commit/f2fc6a855cc0a248a2c646590c33c36c442e832b))

# [6.2.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-6.2.0-rc.1...angular-6.2.0-rc.2) (2026-03-10)


### Bug Fixes

* **tooltip:** removed aria-expanded attribute [#319](https://github.com/TEDI-Design-System/angular/issues/319) ([#346](https://github.com/TEDI-Design-System/angular/issues/346)) ([f61ee3c](https://github.com/TEDI-Design-System/angular/commit/f61ee3c61f5cf7964dbc8a6b504924d398f2e415))

# [6.2.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-6.1.0...angular-6.2.0-rc.1) (2026-03-05)


### Features

* **tag:** new tedi-ready component [#297](https://github.com/TEDI-Design-System/angular/issues/297) ([#298](https://github.com/TEDI-Design-System/angular/issues/298)) ([caf0293](https://github.com/TEDI-Design-System/angular/commit/caf0293115f73095ab9077ca8f5b62cdad535ecf))

# [6.1.0](https://github.com/TEDI-Design-System/angular/compare/angular-6.0.0...angular-6.1.0) (2026-02-26)


### Bug Fixes

* **datepicker:** displayed value not changing on external update [#322](https://github.com/TEDI-Design-System/angular/issues/322) ([#323](https://github.com/TEDI-Design-System/angular/issues/323)) ([adfb6c1](https://github.com/TEDI-Design-System/angular/commit/adfb6c12e4855af1a4724de9e08f9fd8dbc4b835))
* **vertical-stepper:** add missing export [#254](https://github.com/TEDI-Design-System/angular/issues/254) ([#309](https://github.com/TEDI-Design-System/angular/issues/309)) ([5355844](https://github.com/TEDI-Design-System/angular/commit/53558446861cf960f94918ac4cec5113019b2982))


### Features

* **progress-bar:** Add community progress bar [#299](https://github.com/TEDI-Design-System/angular/issues/299) ([b22be12](https://github.com/TEDI-Design-System/angular/commit/b22be1234eeab7bea67172bc4b9e3084af21a835))
* **progress-bar:** Add community progress bar [#299](https://github.com/TEDI-Design-System/angular/issues/299) ([#321](https://github.com/TEDI-Design-System/angular/issues/321)) ([3b75325](https://github.com/TEDI-Design-System/angular/commit/3b7532584d3f480b9e429d5db0fb11196d32abbc))
* **progress-bar:** add progress bar exports [#299](https://github.com/TEDI-Design-System/angular/issues/299) ([e6bc4bf](https://github.com/TEDI-Design-System/angular/commit/e6bc4bfb25456882e98673bc6af7499a1faffdec))

# [6.1.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-6.1.0-rc.2...angular-6.1.0-rc.3) (2026-02-12)


### Features

* **progress-bar:** Add community progress bar [#299](https://github.com/TEDI-Design-System/angular/issues/299) ([b22be12](https://github.com/TEDI-Design-System/angular/commit/b22be1234eeab7bea67172bc4b9e3084af21a835))
* **progress-bar:** add progress bar exports [#299](https://github.com/TEDI-Design-System/angular/issues/299) ([e6bc4bf](https://github.com/TEDI-Design-System/angular/commit/e6bc4bfb25456882e98673bc6af7499a1faffdec))

# [6.1.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-6.1.0-rc.1...angular-6.1.0-rc.2) (2026-02-03)


### Bug Fixes

* **datepicker:** displayed value not changing on external update [#322](https://github.com/TEDI-Design-System/angular/issues/322) ([#323](https://github.com/TEDI-Design-System/angular/issues/323)) ([adfb6c1](https://github.com/TEDI-Design-System/angular/commit/adfb6c12e4855af1a4724de9e08f9fd8dbc4b835))

# [6.1.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-6.0.1-rc.1...angular-6.1.0-rc.1) (2026-02-03)


### Features

* **progress-bar:** Add community progress bar [#299](https://github.com/TEDI-Design-System/angular/issues/299) ([#321](https://github.com/TEDI-Design-System/angular/issues/321)) ([3b75325](https://github.com/TEDI-Design-System/angular/commit/3b7532584d3f480b9e429d5db0fb11196d32abbc))

## [6.0.1-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-6.0.0...angular-6.0.1-rc.1) (2026-01-29)


### Bug Fixes

* **vertical-stepper:** add missing export [#254](https://github.com/TEDI-Design-System/angular/issues/254) ([#309](https://github.com/TEDI-Design-System/angular/issues/309)) ([5355844](https://github.com/TEDI-Design-System/angular/commit/53558446861cf960f94918ac4cec5113019b2982))

# [6.0.0](https://github.com/TEDI-Design-System/angular/compare/angular-5.0.0...angular-6.0.0) (2026-01-29)


### Bug Fixes

* **alert:** changed DOM order of alert elements [#44](https://github.com/TEDI-Design-System/angular/issues/44) ([#278](https://github.com/TEDI-Design-System/angular/issues/278)) ([d5974e3](https://github.com/TEDI-Design-System/angular/commit/d5974e323489110e25b52e6090953ca2665ae85c))
* **alert:** fixed close button overlapping text [#282](https://github.com/TEDI-Design-System/angular/issues/282) ([#287](https://github.com/TEDI-Design-System/angular/issues/287)) ([d2c8e1b](https://github.com/TEDI-Design-System/angular/commit/d2c8e1ba86e4b4dff85b093770c8ab699f26b8b8))
* **breadcrumbs:** migrated from ngFor to new [@for](https://github.com/for) loop with proper item tracking [#305](https://github.com/TEDI-Design-System/angular/issues/305) ([#306](https://github.com/TEDI-Design-System/angular/issues/306)) ([c3916b3](https://github.com/TEDI-Design-System/angular/commit/c3916b3496548d2018947a19d19f819f8d26b64a))
* **button:** added correct focus-visible style [#47](https://github.com/TEDI-Design-System/angular/issues/47) ([#279](https://github.com/TEDI-Design-System/angular/issues/279)) ([431eda9](https://github.com/TEDI-Design-System/angular/commit/431eda90c112fd55ca5cdf957186fd60ea6a3ec7))
* **carousel:** carousel wcag fixes [#241](https://github.com/TEDI-Design-System/angular/issues/241) ([#263](https://github.com/TEDI-Design-System/angular/issues/263)) ([91b6913](https://github.com/TEDI-Design-System/angular/commit/91b69136e3267524b718e8c7e8f709a71765ed54))
* **date-picker:** fixed Date object comparison, fixed WCAG problems [#259](https://github.com/TEDI-Design-System/angular/issues/259) ([#269](https://github.com/TEDI-Design-System/angular/issues/269)) ([0a8277f](https://github.com/TEDI-Design-System/angular/commit/0a8277f2cd6b0304c0ae6a8e9980393ed7fae701))
* **file-dropzone:** make file dropzone update forms on deletion, and use form validation instead of it's own internal implementation ([#239](https://github.com/TEDI-Design-System/angular/issues/239)) ([86ebc6f](https://github.com/TEDI-Design-System/angular/commit/86ebc6ffe7c674f8859410f9dccca92db270641b)), closes [#66](https://github.com/TEDI-Design-System/angular/issues/66) [#66](https://github.com/TEDI-Design-System/angular/issues/66) [#66](https://github.com/TEDI-Design-System/angular/issues/66) [#66](https://github.com/TEDI-Design-System/angular/issues/66) [#66](https://github.com/TEDI-Design-System/angular/issues/66)
* **file-dropzone:** remove single console.log [#66](https://github.com/TEDI-Design-System/angular/issues/66) ([#288](https://github.com/TEDI-Design-System/angular/issues/288)) ([3abde8d](https://github.com/TEDI-Design-System/angular/commit/3abde8d9da916cc6d17035f8879d834fd1372800))
* **header:** fixed header-profile aria-label being read as js code [#291](https://github.com/TEDI-Design-System/angular/issues/291) ([#292](https://github.com/TEDI-Design-System/angular/issues/292)) ([5b626fe](https://github.com/TEDI-Design-System/angular/commit/5b626fea88c6f199f1fd783e28ad868415d88e61))
* **info-button:** added default aria-label [#46](https://github.com/TEDI-Design-System/angular/issues/46) ([#265](https://github.com/TEDI-Design-System/angular/issues/265)) ([a76084f](https://github.com/TEDI-Design-System/angular/commit/a76084f91704075637b6e0e19508c1c0851f94d4))
* **info-button:** fixed circular service import [#46](https://github.com/TEDI-Design-System/angular/issues/46) ([cf49aad](https://github.com/TEDI-Design-System/angular/commit/cf49aade10399a386db6c2d4b45c1aee9a35a239))
* **label:** wcag-compliant required label handling [#50](https://github.com/TEDI-Design-System/angular/issues/50) ([#277](https://github.com/TEDI-Design-System/angular/issues/277)) ([ebfdd96](https://github.com/TEDI-Design-System/angular/commit/ebfdd96edc2dd915d5724cff0e4e711307e0cf77))
* **modal, table-of-contents:** fix import paths [#243](https://github.com/TEDI-Design-System/angular/issues/243) ([#264](https://github.com/TEDI-Design-System/angular/issues/264)) ([2b95a3f](https://github.com/TEDI-Design-System/angular/commit/2b95a3f68d8def6ebb04c4072e6112711361df7b))
* **modal:** use correct z-index variable, default footer align to flex-end [#301](https://github.com/TEDI-Design-System/angular/issues/301) ([#302](https://github.com/TEDI-Design-System/angular/issues/302)) ([c590b0a](https://github.com/TEDI-Design-System/angular/commit/c590b0aa99f776e9d849ccd773197e6305842e1e))
* **number-field:** wcag fixes [#43](https://github.com/TEDI-Design-System/angular/issues/43) ([#286](https://github.com/TEDI-Design-System/angular/issues/286)) ([b24368f](https://github.com/TEDI-Design-System/angular/commit/b24368f2a47520fc0f1158e37d3f6b502e16abad))
* **row, col, collapse:** added tedi-prefix to class names [#251](https://github.com/TEDI-Design-System/angular/issues/251) ([#274](https://github.com/TEDI-Design-System/angular/issues/274)) ([3064c28](https://github.com/TEDI-Design-System/angular/commit/3064c28ed9442daf824ea8fd574b4b86fe2bb5b8))
* **sidenav:** added presentation role to list item components [#303](https://github.com/TEDI-Design-System/angular/issues/303) ([#304](https://github.com/TEDI-Design-System/angular/issues/304)) ([1713ac9](https://github.com/TEDI-Design-System/angular/commit/1713ac9bd11b16b0e2872b5c4d15781cc2abd704))
* **sidenav:** fixed SR semantics, added focus handling and styles [#207](https://github.com/TEDI-Design-System/angular/issues/207) ([#289](https://github.com/TEDI-Design-System/angular/issues/289)) ([865fb38](https://github.com/TEDI-Design-System/angular/commit/865fb387fb083b0d2486e2b68d9c0ac8fa6764c1))
* **text-group, label:** improved SR accessibility, extended tedi-label usage [#49](https://github.com/TEDI-Design-System/angular/issues/49) ([3900e16](https://github.com/TEDI-Design-System/angular/commit/3900e167cac639b5ac3ab6fd4b7698d4bbd4c6f4))
* **toggle, number-field:** renamed id to inputId [#24](https://github.com/TEDI-Design-System/angular/issues/24) ([#266](https://github.com/TEDI-Design-System/angular/issues/266)) ([d451a56](https://github.com/TEDI-Design-System/angular/commit/d451a56a8836159e8975a78e4eba3437486c92e5))
* **toggle:** fixed handle position of active state for default size [#256](https://github.com/TEDI-Design-System/angular/issues/256) ([#257](https://github.com/TEDI-Design-System/angular/issues/257)) ([8357069](https://github.com/TEDI-Design-System/angular/commit/83570693315923d8beb3b69f44f15f5899a905b9))
* **tooltip:** wcag improvements [#45](https://github.com/TEDI-Design-System/angular/issues/45) ([#267](https://github.com/TEDI-Design-System/angular/issues/267)) ([a860c06](https://github.com/TEDI-Design-System/angular/commit/a860c06e60d3d2df6cf2e6441a3e63d1ca7f5044))


### Features

* **toast:** toast tedi-ready component [#270](https://github.com/TEDI-Design-System/angular/issues/270) ([#271](https://github.com/TEDI-Design-System/angular/issues/271)) ([d5e7954](https://github.com/TEDI-Design-System/angular/commit/d5e7954567050b3c7d431b80cda15fd290a0958f))
* **vertical-stepper:** add community vertical stepper [#254](https://github.com/TEDI-Design-System/angular/issues/254) ([#296](https://github.com/TEDI-Design-System/angular/issues/296)) ([a5d9e82](https://github.com/TEDI-Design-System/angular/commit/a5d9e829ab4b5640168befc555c8ece38dd02b52))


### BREAKING CHANGES

* **toggle, number-field:** toggle and number-field components must switch to inputId input

# [6.0.0-rc.11](https://github.com/TEDI-Design-System/angular/compare/angular-6.0.0-rc.10...angular-6.0.0-rc.11) (2026-01-29)


### Bug Fixes

* **breadcrumbs:** migrated from ngFor to new [@for](https://github.com/for) loop with proper item tracking [#305](https://github.com/TEDI-Design-System/angular/issues/305) ([#306](https://github.com/TEDI-Design-System/angular/issues/306)) ([c3916b3](https://github.com/TEDI-Design-System/angular/commit/c3916b3496548d2018947a19d19f819f8d26b64a))

# [6.0.0-rc.10](https://github.com/TEDI-Design-System/angular/compare/angular-6.0.0-rc.9...angular-6.0.0-rc.10) (2026-01-29)


### Features

* **vertical-stepper:** add community vertical stepper [#254](https://github.com/TEDI-Design-System/angular/issues/254) ([#296](https://github.com/TEDI-Design-System/angular/issues/296)) ([a5d9e82](https://github.com/TEDI-Design-System/angular/commit/a5d9e829ab4b5640168befc555c8ece38dd02b52))

# [6.0.0-rc.9](https://github.com/TEDI-Design-System/angular/compare/angular-6.0.0-rc.8...angular-6.0.0-rc.9) (2026-01-29)


### Bug Fixes

* **sidenav:** added presentation role to list item components [#303](https://github.com/TEDI-Design-System/angular/issues/303) ([#304](https://github.com/TEDI-Design-System/angular/issues/304)) ([1713ac9](https://github.com/TEDI-Design-System/angular/commit/1713ac9bd11b16b0e2872b5c4d15781cc2abd704))

# [6.0.0-rc.8](https://github.com/TEDI-Design-System/angular/compare/angular-6.0.0-rc.7...angular-6.0.0-rc.8) (2026-01-29)


### Bug Fixes

* **modal:** use correct z-index variable, default footer align to flex-end [#301](https://github.com/TEDI-Design-System/angular/issues/301) ([#302](https://github.com/TEDI-Design-System/angular/issues/302)) ([c590b0a](https://github.com/TEDI-Design-System/angular/commit/c590b0aa99f776e9d849ccd773197e6305842e1e))

# [6.0.0-rc.7](https://github.com/TEDI-Design-System/angular/compare/angular-6.0.0-rc.6...angular-6.0.0-rc.7) (2026-01-26)


### Features

* **toast:** toast tedi-ready component [#270](https://github.com/TEDI-Design-System/angular/issues/270) ([#271](https://github.com/TEDI-Design-System/angular/issues/271)) ([d5e7954](https://github.com/TEDI-Design-System/angular/commit/d5e7954567050b3c7d431b80cda15fd290a0958f))

# [6.0.0-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-6.0.0-rc.5...angular-6.0.0-rc.6) (2026-01-23)


### Bug Fixes

* **header:** fixed header-profile aria-label being read as js code [#291](https://github.com/TEDI-Design-System/angular/issues/291) ([#292](https://github.com/TEDI-Design-System/angular/issues/292)) ([5b626fe](https://github.com/TEDI-Design-System/angular/commit/5b626fea88c6f199f1fd783e28ad868415d88e61))

# [6.0.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-6.0.0-rc.4...angular-6.0.0-rc.5) (2026-01-23)


### Bug Fixes

* **sidenav:** fixed SR semantics, added focus handling and styles [#207](https://github.com/TEDI-Design-System/angular/issues/207) ([#289](https://github.com/TEDI-Design-System/angular/issues/289)) ([865fb38](https://github.com/TEDI-Design-System/angular/commit/865fb387fb083b0d2486e2b68d9c0ac8fa6764c1))

# [6.0.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-6.0.0-rc.3...angular-6.0.0-rc.4) (2026-01-23)


### Bug Fixes

* **file-dropzone:** remove single console.log [#66](https://github.com/TEDI-Design-System/angular/issues/66) ([#288](https://github.com/TEDI-Design-System/angular/issues/288)) ([3abde8d](https://github.com/TEDI-Design-System/angular/commit/3abde8d9da916cc6d17035f8879d834fd1372800))

# [6.0.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-6.0.0-rc.2...angular-6.0.0-rc.3) (2026-01-22)


### Bug Fixes

* **alert:** fixed close button overlapping text [#282](https://github.com/TEDI-Design-System/angular/issues/282) ([#287](https://github.com/TEDI-Design-System/angular/issues/287)) ([d2c8e1b](https://github.com/TEDI-Design-System/angular/commit/d2c8e1ba86e4b4dff85b093770c8ab699f26b8b8))
* **number-field:** wcag fixes [#43](https://github.com/TEDI-Design-System/angular/issues/43) ([#286](https://github.com/TEDI-Design-System/angular/issues/286)) ([b24368f](https://github.com/TEDI-Design-System/angular/commit/b24368f2a47520fc0f1158e37d3f6b502e16abad))
* **text-group, label:** improved SR accessibility, extended tedi-label usage [#49](https://github.com/TEDI-Design-System/angular/issues/49) ([3900e16](https://github.com/TEDI-Design-System/angular/commit/3900e167cac639b5ac3ab6fd4b7698d4bbd4c6f4))

# [6.0.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-6.0.0-rc.1...angular-6.0.0-rc.2) (2026-01-20)


### Bug Fixes

* **date-picker:** fixed Date object comparison, fixed WCAG problems [#259](https://github.com/TEDI-Design-System/angular/issues/259) ([#269](https://github.com/TEDI-Design-System/angular/issues/269)) ([0a8277f](https://github.com/TEDI-Design-System/angular/commit/0a8277f2cd6b0304c0ae6a8e9980393ed7fae701))

# [6.0.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-5.0.1-rc.8...angular-6.0.0-rc.1) (2026-01-20)


### Bug Fixes

* **toggle, number-field:** renamed id to inputId [#24](https://github.com/TEDI-Design-System/angular/issues/24) ([#266](https://github.com/TEDI-Design-System/angular/issues/266)) ([d451a56](https://github.com/TEDI-Design-System/angular/commit/d451a56a8836159e8975a78e4eba3437486c92e5))


### BREAKING CHANGES

* **toggle, number-field:** toggle and number-field components must switch to inputId input

## [5.0.1-rc.8](https://github.com/TEDI-Design-System/angular/compare/angular-5.0.1-rc.7...angular-5.0.1-rc.8) (2026-01-20)


### Bug Fixes

* **button:** added correct focus-visible style [#47](https://github.com/TEDI-Design-System/angular/issues/47) ([#279](https://github.com/TEDI-Design-System/angular/issues/279)) ([431eda9](https://github.com/TEDI-Design-System/angular/commit/431eda90c112fd55ca5cdf957186fd60ea6a3ec7))

## [5.0.1-rc.7](https://github.com/TEDI-Design-System/angular/compare/angular-5.0.1-rc.6...angular-5.0.1-rc.7) (2026-01-20)


### Bug Fixes

* **label:** wcag-compliant required label handling [#50](https://github.com/TEDI-Design-System/angular/issues/50) ([#277](https://github.com/TEDI-Design-System/angular/issues/277)) ([ebfdd96](https://github.com/TEDI-Design-System/angular/commit/ebfdd96edc2dd915d5724cff0e4e711307e0cf77))

## [5.0.1-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-5.0.1-rc.5...angular-5.0.1-rc.6) (2026-01-20)


### Bug Fixes

* **alert:** changed DOM order of alert elements [#44](https://github.com/TEDI-Design-System/angular/issues/44) ([#278](https://github.com/TEDI-Design-System/angular/issues/278)) ([d5974e3](https://github.com/TEDI-Design-System/angular/commit/d5974e323489110e25b52e6090953ca2665ae85c))

## [5.0.1-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-5.0.1-rc.4...angular-5.0.1-rc.5) (2026-01-20)


### Bug Fixes

* **row, col, collapse:** added tedi-prefix to class names [#251](https://github.com/TEDI-Design-System/angular/issues/251) ([#274](https://github.com/TEDI-Design-System/angular/issues/274)) ([3064c28](https://github.com/TEDI-Design-System/angular/commit/3064c28ed9442daf824ea8fd574b4b86fe2bb5b8))

## [5.0.1-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-5.0.1-rc.3...angular-5.0.1-rc.4) (2026-01-19)


### Bug Fixes

* **carousel:** carousel wcag fixes [#241](https://github.com/TEDI-Design-System/angular/issues/241) ([#263](https://github.com/TEDI-Design-System/angular/issues/263)) ([91b6913](https://github.com/TEDI-Design-System/angular/commit/91b69136e3267524b718e8c7e8f709a71765ed54))
* **info-button:** added default aria-label [#46](https://github.com/TEDI-Design-System/angular/issues/46) ([#265](https://github.com/TEDI-Design-System/angular/issues/265)) ([a76084f](https://github.com/TEDI-Design-System/angular/commit/a76084f91704075637b6e0e19508c1c0851f94d4))
* **info-button:** fixed circular service import [#46](https://github.com/TEDI-Design-System/angular/issues/46) ([cf49aad](https://github.com/TEDI-Design-System/angular/commit/cf49aade10399a386db6c2d4b45c1aee9a35a239))
* **tooltip:** wcag improvements [#45](https://github.com/TEDI-Design-System/angular/issues/45) ([#267](https://github.com/TEDI-Design-System/angular/issues/267)) ([a860c06](https://github.com/TEDI-Design-System/angular/commit/a860c06e60d3d2df6cf2e6441a3e63d1ca7f5044))

## [5.0.1-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-5.0.1-rc.2...angular-5.0.1-rc.3) (2026-01-16)


### Bug Fixes

* **file-dropzone:** make file dropzone update forms on deletion, and use form validation instead of it's own internal implementation ([#239](https://github.com/TEDI-Design-System/angular/issues/239)) ([86ebc6f](https://github.com/TEDI-Design-System/angular/commit/86ebc6ffe7c674f8859410f9dccca92db270641b)), closes [#66](https://github.com/TEDI-Design-System/angular/issues/66) [#66](https://github.com/TEDI-Design-System/angular/issues/66) [#66](https://github.com/TEDI-Design-System/angular/issues/66) [#66](https://github.com/TEDI-Design-System/angular/issues/66) [#66](https://github.com/TEDI-Design-System/angular/issues/66)

## [5.0.1-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-5.0.1-rc.1...angular-5.0.1-rc.2) (2026-01-16)


### Bug Fixes

* **modal, table-of-contents:** fix import paths [#243](https://github.com/TEDI-Design-System/angular/issues/243) ([#264](https://github.com/TEDI-Design-System/angular/issues/264)) ([2b95a3f](https://github.com/TEDI-Design-System/angular/commit/2b95a3f68d8def6ebb04c4072e6112711361df7b))

## [5.0.1-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-5.0.0...angular-5.0.1-rc.1) (2026-01-13)


### Bug Fixes

* **toggle:** fixed handle position of active state for default size [#256](https://github.com/TEDI-Design-System/angular/issues/256) ([#257](https://github.com/TEDI-Design-System/angular/issues/257)) ([8357069](https://github.com/TEDI-Design-System/angular/commit/83570693315923d8beb3b69f44f15f5899a905b9))

# [5.0.0](https://github.com/TEDI-Design-System/angular/compare/angular-4.1.0...angular-5.0.0) (2026-01-08)


### Bug Fixes

* **base-colors:** fix story with new css variables [#240](https://github.com/TEDI-Design-System/angular/issues/240) ([01312c8](https://github.com/TEDI-Design-System/angular/commit/01312c8304fe558def3a0b29a8119c40d427792b))
* **checkbox:** fix indeterminate state + add storybook inputs [#227](https://github.com/TEDI-Design-System/angular/issues/227) ([d8a9a8c](https://github.com/TEDI-Design-System/angular/commit/d8a9a8c2b07b5ea06e5424ee7b05321dbd53d3c9))
* **checkbox:** undo debug storybook defaults [#227](https://github.com/TEDI-Design-System/angular/issues/227) ([68a883c](https://github.com/TEDI-Design-System/angular/commit/68a883c20da974a85424a9b4c2ce137ffda8233d))
* **header-profile:** add aria-label to button [#206](https://github.com/TEDI-Design-System/angular/issues/206) ([e9d4585](https://github.com/TEDI-Design-System/angular/commit/e9d458594f02cd16bdb7f7a7e898c25d5687e41f))
* **header-profile:** fix imports and tests [#206](https://github.com/TEDI-Design-System/angular/issues/206) ([f2d0694](https://github.com/TEDI-Design-System/angular/commit/f2d0694e742a8e9b674f4b67d2131cc7b703741d))
* **header,popover:** fix typo and tests [#206](https://github.com/TEDI-Design-System/angular/issues/206) ([5e012c6](https://github.com/TEDI-Design-System/angular/commit/5e012c6b0bff982e1b54de335d274cd86f1714f6))
* **link:** add screen reader text [#244](https://github.com/TEDI-Design-System/angular/issues/244) ([d9e1941](https://github.com/TEDI-Design-System/angular/commit/d9e194175e13969a987069df744629cae912a62d))
* **popover, header, datepicker:** fix popover and related components [#206](https://github.com/TEDI-Design-System/angular/issues/206) ([e1257fa](https://github.com/TEDI-Design-System/angular/commit/e1257fae9596c27546630b829eeca58d700431f9))
* **sidenav:** fix css variable [#52](https://github.com/TEDI-Design-System/angular/issues/52) ([46de96b](https://github.com/TEDI-Design-System/angular/commit/46de96b79206c4ff8dc7982819a44f9aaeaac4ab))
* **sidenav:** fix wcag issues [#52](https://github.com/TEDI-Design-System/angular/issues/52) ([c252b7c](https://github.com/TEDI-Design-System/angular/commit/c252b7c18f76e2212c4777d440af7ed8003e85cf))
* **table-of-contents:** fix import paths [#240](https://github.com/TEDI-Design-System/angular/issues/240) ([ea7bb5f](https://github.com/TEDI-Design-System/angular/commit/ea7bb5fac1ed6bb1d1bfb6131f4f2c803a1aa88c))
* **variables:** remove responsive-style mixins [#209](https://github.com/TEDI-Design-System/angular/issues/209) ([#214](https://github.com/TEDI-Design-System/angular/issues/214)) ([3f44f41](https://github.com/TEDI-Design-System/angular/commit/3f44f41f98efce7a7fa7e0c6bec1a949f114c28a))


### Features

* **colors:** update tedi-core version [#240](https://github.com/TEDI-Design-System/angular/issues/240) ([3043816](https://github.com/TEDI-Design-System/angular/commit/3043816efc241a2c8bd0497352dde7949601e16b))
* **floating-button:** add barrel index eports [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([0e80438](https://github.com/TEDI-Design-System/angular/commit/0e80438c77ad53fc79b5e3bc746f665e001b96cb))
* **floating-button:** ensure to not use non encapsulated styles in floating button [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([0b65dd8](https://github.com/TEDI-Design-System/angular/commit/0b65dd878ffcf5df5ac1eff0f74f09e18430c943))
* **floating-button:** export base-button directive in index file [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([094fb59](https://github.com/TEDI-Design-System/angular/commit/094fb594f86ca42518a7ede03224a11918445a6f))
* **floating-button:** finishing touches on story to fix text aligment + args [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([4537ea8](https://github.com/TEDI-Design-System/angular/commit/4537ea8f3848a9bffb0b0c487efc8d6763fbbdf7))
* **floating-button:** fix button css variable [#229](https://github.com/TEDI-Design-System/angular/issues/229) ([edbfbee](https://github.com/TEDI-Design-System/angular/commit/edbfbeefe43b40b61cb359080c2f8515ee604fa7))
* **floating-button:** fix css variable name [#229](https://github.com/TEDI-Design-System/angular/issues/229) ([0419a13](https://github.com/TEDI-Design-System/angular/commit/0419a13a84653bda54e57867e43ee0b0c7587e6d))
* **floating-button:** fix icon only [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([439f455](https://github.com/TEDI-Design-System/angular/commit/439f45576e5c12e4b5bbc16bf41f8804524b927d))
* **floating-button:** fix import [#229](https://github.com/TEDI-Design-System/angular/issues/229) ([bc3786b](https://github.com/TEDI-Design-System/angular/commit/bc3786bb166c082b05321c34094cec4bcf0e72bc))
* **floating-button:** fix scss build warning [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([4b37b13](https://github.com/TEDI-Design-System/angular/commit/4b37b131db7325f0168c97ff9edb658a0f174e15))
* **floating-button:** fix tesst [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([e0229be](https://github.com/TEDI-Design-System/angular/commit/e0229be9625fb96b928d3475d6902549d74afba2))
* **floating-button:** initial commit - create floating-button component [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([7a8aaa8](https://github.com/TEDI-Design-System/angular/commit/7a8aaa8c7ca0b3b88862624fe0f28fe553b7d651))
* **floating-button:** keep min-height [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([4f80011](https://github.com/TEDI-Design-System/angular/commit/4f8001133e96421b42fd24537de36b9def7824b6))
* **floating-button:** more style/storybook changes [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([7b0b1ca](https://github.com/TEDI-Design-System/angular/commit/7b0b1caa26a44c31bb379847104b2386cddf84c2))
* **floating-button:** move button implementation to directive to use as shared [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([eed60d1](https://github.com/TEDI-Design-System/angular/commit/eed60d14d84b0cc47f3dd5b38be120dbf309276f))
* **floating-button:** move inputs into button and floating button comp + narrower types [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([09e98d6](https://github.com/TEDI-Design-System/angular/commit/09e98d68a963693ff2d76752a2fbed8c6ebda307))
* **floating-button:** move to correct folder [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([bb12938](https://github.com/TEDI-Design-System/angular/commit/bb12938a8f58e66f47c2c8d031ec657f9c4aab2c))
* **floating-button:** prepare storybook + move styles to button.component.css [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([d9d6a07](https://github.com/TEDI-Design-System/angular/commit/d9d6a07b6f6014d5795534186e90a300cfde8565))
* **floating-button:** re-add box-shadow + add links to storybook [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([0b0a15e](https://github.com/TEDI-Design-System/angular/commit/0b0a15eb7983daa09b04eca7cb1322f54f06d469))
* **floating-button:** refactor into selector component + trim styles [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([266e82a](https://github.com/TEDI-Design-System/angular/commit/266e82ab2adaee575a4c36fd30f9003120949131))
* **floating-button:** remove debug css [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([e7ec55c](https://github.com/TEDI-Design-System/angular/commit/e7ec55c8c6a08373b2e61d9acf981356ca73d304))
* **floating-button:** remove debug log [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([7f3c5b3](https://github.com/TEDI-Design-System/angular/commit/7f3c5b3b6777f00fc4e0f2c68bcaa8f59109c636))
* **floating-button:** remove id [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([f962835](https://github.com/TEDI-Design-System/angular/commit/f962835132f33b4d4630a1c268e92280f770abbe))
* **floating-button:** remove unused commented code [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([881ee6d](https://github.com/TEDI-Design-System/angular/commit/881ee6da87b1de014c35b9f42a124842c8c48fff))
* **floating-button:** replace responsive-styles mixin [#229](https://github.com/TEDI-Design-System/angular/issues/229) ([14aa03c](https://github.com/TEDI-Design-System/angular/commit/14aa03c6b21e400c9f312fc2f089cf02666ba4d1))
* **floating-button:** resolve conflicts [#229](https://github.com/TEDI-Design-System/angular/issues/229) ([54c8a52](https://github.com/TEDI-Design-System/angular/commit/54c8a52d1a974c3139f209365eca0bd380e499c6))
* **floating-button:** storybook polishing [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([c5c8dea](https://github.com/TEDI-Design-System/angular/commit/c5c8dea378900304ea5daa003d686a71e8b7f932))
* **floating-button:** use component instead of directive, move styles to floating button [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([60926d3](https://github.com/TEDI-Design-System/angular/commit/60926d3cd3c30c0756c5d1386bdcfa4dad9eb912))
* **floating-button:** use default size by default in storybook [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([4b3715f](https://github.com/TEDI-Design-System/angular/commit/4b3715f29cc4d37375de4e23dc4fe48cb55f12b9))
* **table-of-contents:** add community table of contents ([#215](https://github.com/TEDI-Design-System/angular/issues/215)) ([fec3f5c](https://github.com/TEDI-Design-System/angular/commit/fec3f5c48122e2493d16d9b9ebb1cba53f5c8b05)), closes [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200)


### BREAKING CHANGES

* **popover, header, datepicker:** replace popover trigger component with popover trigger directive

# [5.0.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-5.0.0-rc.2...angular-5.0.0-rc.3) (2025-12-23)


### Bug Fixes

* **sidenav:** fix css variable [#52](https://github.com/TEDI-Design-System/angular/issues/52) ([46de96b](https://github.com/TEDI-Design-System/angular/commit/46de96b79206c4ff8dc7982819a44f9aaeaac4ab))
* **sidenav:** fix wcag issues [#52](https://github.com/TEDI-Design-System/angular/issues/52) ([c252b7c](https://github.com/TEDI-Design-System/angular/commit/c252b7c18f76e2212c4777d440af7ed8003e85cf))

# [5.0.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-5.0.0-rc.1...angular-5.0.0-rc.2) (2025-12-23)


### Bug Fixes

* **link:** add screen reader text [#244](https://github.com/TEDI-Design-System/angular/issues/244) ([d9e1941](https://github.com/TEDI-Design-System/angular/commit/d9e194175e13969a987069df744629cae912a62d))

# [5.0.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-4.2.0-rc.1...angular-5.0.0-rc.1) (2025-12-23)


### Bug Fixes

* **base-colors:** fix story with new css variables [#240](https://github.com/TEDI-Design-System/angular/issues/240) ([01312c8](https://github.com/TEDI-Design-System/angular/commit/01312c8304fe558def3a0b29a8119c40d427792b))
* **header-profile:** add aria-label to button [#206](https://github.com/TEDI-Design-System/angular/issues/206) ([e9d4585](https://github.com/TEDI-Design-System/angular/commit/e9d458594f02cd16bdb7f7a7e898c25d5687e41f))
* **header-profile:** fix imports and tests [#206](https://github.com/TEDI-Design-System/angular/issues/206) ([f2d0694](https://github.com/TEDI-Design-System/angular/commit/f2d0694e742a8e9b674f4b67d2131cc7b703741d))
* **header,popover:** fix typo and tests [#206](https://github.com/TEDI-Design-System/angular/issues/206) ([5e012c6](https://github.com/TEDI-Design-System/angular/commit/5e012c6b0bff982e1b54de335d274cd86f1714f6))
* **popover, header, datepicker:** fix popover and related components [#206](https://github.com/TEDI-Design-System/angular/issues/206) ([e1257fa](https://github.com/TEDI-Design-System/angular/commit/e1257fae9596c27546630b829eeca58d700431f9))
* **table-of-contents:** fix import paths [#240](https://github.com/TEDI-Design-System/angular/issues/240) ([ea7bb5f](https://github.com/TEDI-Design-System/angular/commit/ea7bb5fac1ed6bb1d1bfb6131f4f2c803a1aa88c))


### Features

* **colors:** update tedi-core version [#240](https://github.com/TEDI-Design-System/angular/issues/240) ([3043816](https://github.com/TEDI-Design-System/angular/commit/3043816efc241a2c8bd0497352dde7949601e16b))
* **table-of-contents:** add community table of contents ([#215](https://github.com/TEDI-Design-System/angular/issues/215)) ([fec3f5c](https://github.com/TEDI-Design-System/angular/commit/fec3f5c48122e2493d16d9b9ebb1cba53f5c8b05)), closes [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200) [#200](https://github.com/TEDI-Design-System/angular/issues/200)


### BREAKING CHANGES

* **popover, header, datepicker:** replace popover trigger component with popover trigger directive

# [4.2.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-4.1.1-rc.2...angular-4.2.0-rc.1) (2025-12-05)


### Features

* **floating-button:** add barrel index eports [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([0e80438](https://github.com/TEDI-Design-System/angular/commit/0e80438c77ad53fc79b5e3bc746f665e001b96cb))
* **floating-button:** ensure to not use non encapsulated styles in floating button [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([0b65dd8](https://github.com/TEDI-Design-System/angular/commit/0b65dd878ffcf5df5ac1eff0f74f09e18430c943))
* **floating-button:** export base-button directive in index file [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([094fb59](https://github.com/TEDI-Design-System/angular/commit/094fb594f86ca42518a7ede03224a11918445a6f))
* **floating-button:** finishing touches on story to fix text aligment + args [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([4537ea8](https://github.com/TEDI-Design-System/angular/commit/4537ea8f3848a9bffb0b0c487efc8d6763fbbdf7))
* **floating-button:** fix button css variable [#229](https://github.com/TEDI-Design-System/angular/issues/229) ([edbfbee](https://github.com/TEDI-Design-System/angular/commit/edbfbeefe43b40b61cb359080c2f8515ee604fa7))
* **floating-button:** fix css variable name [#229](https://github.com/TEDI-Design-System/angular/issues/229) ([0419a13](https://github.com/TEDI-Design-System/angular/commit/0419a13a84653bda54e57867e43ee0b0c7587e6d))
* **floating-button:** fix icon only [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([439f455](https://github.com/TEDI-Design-System/angular/commit/439f45576e5c12e4b5bbc16bf41f8804524b927d))
* **floating-button:** fix import [#229](https://github.com/TEDI-Design-System/angular/issues/229) ([bc3786b](https://github.com/TEDI-Design-System/angular/commit/bc3786bb166c082b05321c34094cec4bcf0e72bc))
* **floating-button:** fix scss build warning [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([4b37b13](https://github.com/TEDI-Design-System/angular/commit/4b37b131db7325f0168c97ff9edb658a0f174e15))
* **floating-button:** fix tesst [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([e0229be](https://github.com/TEDI-Design-System/angular/commit/e0229be9625fb96b928d3475d6902549d74afba2))
* **floating-button:** initial commit - create floating-button component [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([7a8aaa8](https://github.com/TEDI-Design-System/angular/commit/7a8aaa8c7ca0b3b88862624fe0f28fe553b7d651))
* **floating-button:** keep min-height [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([4f80011](https://github.com/TEDI-Design-System/angular/commit/4f8001133e96421b42fd24537de36b9def7824b6))
* **floating-button:** more style/storybook changes [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([7b0b1ca](https://github.com/TEDI-Design-System/angular/commit/7b0b1caa26a44c31bb379847104b2386cddf84c2))
* **floating-button:** move button implementation to directive to use as shared [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([eed60d1](https://github.com/TEDI-Design-System/angular/commit/eed60d14d84b0cc47f3dd5b38be120dbf309276f))
* **floating-button:** move inputs into button and floating button comp + narrower types [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([09e98d6](https://github.com/TEDI-Design-System/angular/commit/09e98d68a963693ff2d76752a2fbed8c6ebda307))
* **floating-button:** move to correct folder [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([bb12938](https://github.com/TEDI-Design-System/angular/commit/bb12938a8f58e66f47c2c8d031ec657f9c4aab2c))
* **floating-button:** prepare storybook + move styles to button.component.css [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([d9d6a07](https://github.com/TEDI-Design-System/angular/commit/d9d6a07b6f6014d5795534186e90a300cfde8565))
* **floating-button:** re-add box-shadow + add links to storybook [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([0b0a15e](https://github.com/TEDI-Design-System/angular/commit/0b0a15eb7983daa09b04eca7cb1322f54f06d469))
* **floating-button:** refactor into selector component + trim styles [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([266e82a](https://github.com/TEDI-Design-System/angular/commit/266e82ab2adaee575a4c36fd30f9003120949131))
* **floating-button:** remove debug css [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([e7ec55c](https://github.com/TEDI-Design-System/angular/commit/e7ec55c8c6a08373b2e61d9acf981356ca73d304))
* **floating-button:** remove debug log [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([7f3c5b3](https://github.com/TEDI-Design-System/angular/commit/7f3c5b3b6777f00fc4e0f2c68bcaa8f59109c636))
* **floating-button:** remove id [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([f962835](https://github.com/TEDI-Design-System/angular/commit/f962835132f33b4d4630a1c268e92280f770abbe))
* **floating-button:** remove unused commented code [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([881ee6d](https://github.com/TEDI-Design-System/angular/commit/881ee6da87b1de014c35b9f42a124842c8c48fff))
* **floating-button:** replace responsive-styles mixin [#229](https://github.com/TEDI-Design-System/angular/issues/229) ([14aa03c](https://github.com/TEDI-Design-System/angular/commit/14aa03c6b21e400c9f312fc2f089cf02666ba4d1))
* **floating-button:** resolve conflicts [#229](https://github.com/TEDI-Design-System/angular/issues/229) ([54c8a52](https://github.com/TEDI-Design-System/angular/commit/54c8a52d1a974c3139f209365eca0bd380e499c6))
* **floating-button:** storybook polishing [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([c5c8dea](https://github.com/TEDI-Design-System/angular/commit/c5c8dea378900304ea5daa003d686a71e8b7f932))
* **floating-button:** use component instead of directive, move styles to floating button [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([60926d3](https://github.com/TEDI-Design-System/angular/commit/60926d3cd3c30c0756c5d1386bdcfa4dad9eb912))
* **floating-button:** use default size by default in storybook [#195](https://github.com/TEDI-Design-System/angular/issues/195) ([4b3715f](https://github.com/TEDI-Design-System/angular/commit/4b3715f29cc4d37375de4e23dc4fe48cb55f12b9))

## [4.1.1-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-4.1.1-rc.1...angular-4.1.1-rc.2) (2025-12-04)


### Bug Fixes

* **variables:** remove responsive-style mixins [#209](https://github.com/TEDI-Design-System/angular/issues/209) ([#214](https://github.com/TEDI-Design-System/angular/issues/214)) ([3f44f41](https://github.com/TEDI-Design-System/angular/commit/3f44f41f98efce7a7fa7e0c6bec1a949f114c28a))

## [4.1.1-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-4.1.0...angular-4.1.1-rc.1) (2025-12-02)


### Bug Fixes

* **checkbox:** fix indeterminate state + add storybook inputs [#227](https://github.com/TEDI-Design-System/angular/issues/227) ([d8a9a8c](https://github.com/TEDI-Design-System/angular/commit/d8a9a8c2b07b5ea06e5424ee7b05321dbd53d3c9))
* **checkbox:** undo debug storybook defaults [#227](https://github.com/TEDI-Design-System/angular/issues/227) ([68a883c](https://github.com/TEDI-Design-System/angular/commit/68a883c20da974a85424a9b4c2ce137ffda8233d))

# [4.1.0](https://github.com/TEDI-Design-System/angular/compare/angular-4.0.0...angular-4.1.0) (2025-11-27)


### Bug Fixes

* **card:** fix overall padding not functioning [#184](https://github.com/TEDI-Design-System/angular/issues/184) ([f2213b3](https://github.com/TEDI-Design-System/angular/commit/f2213b37a74f158ce926208edd1f6da9f73df6cb))
* **file-dropzone:** fix aligment of info button in file-dropzone [#186](https://github.com/TEDI-Design-System/angular/issues/186) ([bb94cb1](https://github.com/TEDI-Design-System/angular/commit/bb94cb14e411506deb0df6fd6272be5ea75a8572))
* **modal-storybook:** add extra description for modal storybook [#203](https://github.com/TEDI-Design-System/angular/issues/203) ([#204](https://github.com/TEDI-Design-System/angular/issues/204)) ([1e08d16](https://github.com/TEDI-Design-System/angular/commit/1e08d16b0af924d125dbd0caeb1b07932758caa1))
* **tooltip:** add openWith input, fix tooltip opening [#182](https://github.com/TEDI-Design-System/angular/issues/182) ([0c0469e](https://github.com/TEDI-Design-System/angular/commit/0c0469ead42d4e5e86389298d28c5d7207a69538))


### Features

* **checkbox:** add TEDI-Ready checkbox component [#74](https://github.com/TEDI-Design-System/angular/issues/74) ([637b9c0](https://github.com/TEDI-Design-System/angular/commit/637b9c04b25be4d85084cb0da74d02d59cc474fc))
* **date-picker:** add date-picker component [#190](https://github.com/TEDI-Design-System/angular/issues/190) ([adb97a0](https://github.com/TEDI-Design-System/angular/commit/adb97a01b31096d51a5669dee25e95a82a110cf1))
* **date-picker:** add date-picker tests, dropdown tests [#190](https://github.com/TEDI-Design-System/angular/issues/190) ([f4f2b53](https://github.com/TEDI-Design-System/angular/commit/f4f2b53ff6fcc76d37fbec550c9f182d48656334))
* **date-picker:** add dropdown, change popover [#190](https://github.com/TEDI-Design-System/angular/issues/190) ([dd694bc](https://github.com/TEDI-Design-System/angular/commit/dd694bc2e93b2645d027689e272b33087391d512))
* **date-picker:** fix conflicts [#190](https://github.com/TEDI-Design-System/angular/issues/190) ([f72ea2c](https://github.com/TEDI-Design-System/angular/commit/f72ea2c115cf8ca1f72083ffbdcd0ff9538e2ff8))
* **date-picker:** wcag improvements [#190](https://github.com/TEDI-Design-System/angular/issues/190) ([3ebe215](https://github.com/TEDI-Design-System/angular/commit/3ebe2153ca3625c9ee7ba101e75b65926d2c89d0))
* **dropdown:** add missing tests [#190](https://github.com/TEDI-Design-System/angular/issues/190) ([184187b](https://github.com/TEDI-Design-System/angular/commit/184187b3ebd06ad7fb2316c51ebbedcbb6014ee0))
* **file-dropzone:** add ng-content for file list [#186](https://github.com/TEDI-Design-System/angular/issues/186) ([8dd9c81](https://github.com/TEDI-Design-System/angular/commit/8dd9c81224ae75360a979ec6ec2d47589bcef338))
* **modal:** add tedi ready modal [#189](https://github.com/TEDI-Design-System/angular/issues/189) ([391ea0f](https://github.com/TEDI-Design-System/angular/commit/391ea0f3c238bf526ac991a8c21a0e155b41092d))
* **modal:** add tests [#189](https://github.com/TEDI-Design-System/angular/issues/189) ([2e0e9aa](https://github.com/TEDI-Design-System/angular/commit/2e0e9aa4f95b614ea0e85fb079bb6f520a714e55))
* **modal:** update stories [#189](https://github.com/TEDI-Design-System/angular/issues/189) ([70df5a6](https://github.com/TEDI-Design-System/angular/commit/70df5a682f3497c36f7d7571dd2afe2641f51d94))
* **modal:** update tedi core version [#189](https://github.com/TEDI-Design-System/angular/issues/189) ([ef9b99c](https://github.com/TEDI-Design-System/angular/commit/ef9b99c109c87c64c8b2bbac8c485a25c0869947))
* **theme-provider:** add global themes support [#191](https://github.com/TEDI-Design-System/angular/issues/191) ([#197](https://github.com/TEDI-Design-System/angular/issues/197)) ([e4c1ecf](https://github.com/TEDI-Design-System/angular/commit/e4c1ecfa9f69157dab3f66c84d4536ce2f3a3883))

# [4.1.0-rc.6](https://github.com/TEDI-Design-System/angular/compare/angular-4.1.0-rc.5...angular-4.1.0-rc.6) (2025-11-27)


### Bug Fixes

* **modal-storybook:** add extra description for modal storybook [#203](https://github.com/TEDI-Design-System/angular/issues/203) ([#204](https://github.com/TEDI-Design-System/angular/issues/204)) ([1e08d16](https://github.com/TEDI-Design-System/angular/commit/1e08d16b0af924d125dbd0caeb1b07932758caa1))

# [4.1.0-rc.5](https://github.com/TEDI-Design-System/angular/compare/angular-4.1.0-rc.4...angular-4.1.0-rc.5) (2025-11-25)


### Features

* **theme-provider:** add global themes support [#191](https://github.com/TEDI-Design-System/angular/issues/191) ([#197](https://github.com/TEDI-Design-System/angular/issues/197)) ([e4c1ecf](https://github.com/TEDI-Design-System/angular/commit/e4c1ecfa9f69157dab3f66c84d4536ce2f3a3883))

# [4.1.0-rc.4](https://github.com/TEDI-Design-System/angular/compare/angular-4.1.0-rc.3...angular-4.1.0-rc.4) (2025-11-24)


### Features

* **date-picker:** add date-picker component [#190](https://github.com/TEDI-Design-System/angular/issues/190) ([adb97a0](https://github.com/TEDI-Design-System/angular/commit/adb97a01b31096d51a5669dee25e95a82a110cf1))
* **date-picker:** add date-picker tests, dropdown tests [#190](https://github.com/TEDI-Design-System/angular/issues/190) ([f4f2b53](https://github.com/TEDI-Design-System/angular/commit/f4f2b53ff6fcc76d37fbec550c9f182d48656334))
* **date-picker:** add dropdown, change popover [#190](https://github.com/TEDI-Design-System/angular/issues/190) ([dd694bc](https://github.com/TEDI-Design-System/angular/commit/dd694bc2e93b2645d027689e272b33087391d512))
* **date-picker:** fix conflicts [#190](https://github.com/TEDI-Design-System/angular/issues/190) ([f72ea2c](https://github.com/TEDI-Design-System/angular/commit/f72ea2c115cf8ca1f72083ffbdcd0ff9538e2ff8))
* **date-picker:** wcag improvements [#190](https://github.com/TEDI-Design-System/angular/issues/190) ([3ebe215](https://github.com/TEDI-Design-System/angular/commit/3ebe2153ca3625c9ee7ba101e75b65926d2c89d0))
* **dropdown:** add missing tests [#190](https://github.com/TEDI-Design-System/angular/issues/190) ([184187b](https://github.com/TEDI-Design-System/angular/commit/184187b3ebd06ad7fb2316c51ebbedcbb6014ee0))

# [4.1.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-4.1.0-rc.2...angular-4.1.0-rc.3) (2025-11-24)


### Features

* **checkbox:** add TEDI-Ready checkbox component [#74](https://github.com/TEDI-Design-System/angular/issues/74) ([637b9c0](https://github.com/TEDI-Design-System/angular/commit/637b9c04b25be4d85084cb0da74d02d59cc474fc))

# [4.1.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-4.1.0-rc.1...angular-4.1.0-rc.2) (2025-11-24)


### Features

* **modal:** add tedi ready modal [#189](https://github.com/TEDI-Design-System/angular/issues/189) ([391ea0f](https://github.com/TEDI-Design-System/angular/commit/391ea0f3c238bf526ac991a8c21a0e155b41092d))
* **modal:** add tests [#189](https://github.com/TEDI-Design-System/angular/issues/189) ([2e0e9aa](https://github.com/TEDI-Design-System/angular/commit/2e0e9aa4f95b614ea0e85fb079bb6f520a714e55))
* **modal:** update stories [#189](https://github.com/TEDI-Design-System/angular/issues/189) ([70df5a6](https://github.com/TEDI-Design-System/angular/commit/70df5a682f3497c36f7d7571dd2afe2641f51d94))
* **modal:** update tedi core version [#189](https://github.com/TEDI-Design-System/angular/issues/189) ([ef9b99c](https://github.com/TEDI-Design-System/angular/commit/ef9b99c109c87c64c8b2bbac8c485a25c0869947))

# [4.1.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-4.0.1-rc.2...angular-4.1.0-rc.1) (2025-11-14)


### Bug Fixes

* **file-dropzone:** fix aligment of info button in file-dropzone [#186](https://github.com/TEDI-Design-System/angular/issues/186) ([bb94cb1](https://github.com/TEDI-Design-System/angular/commit/bb94cb14e411506deb0df6fd6272be5ea75a8572))


### Features

* **file-dropzone:** add ng-content for file list [#186](https://github.com/TEDI-Design-System/angular/issues/186) ([8dd9c81](https://github.com/TEDI-Design-System/angular/commit/8dd9c81224ae75360a979ec6ec2d47589bcef338))

## [4.0.1-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-4.0.1-rc.1...angular-4.0.1-rc.2) (2025-11-04)


### Bug Fixes

* **card:** fix overall padding not functioning [#184](https://github.com/TEDI-Design-System/angular/issues/184) ([f2213b3](https://github.com/TEDI-Design-System/angular/commit/f2213b37a74f158ce926208edd1f6da9f73df6cb))

## [4.0.1-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-4.0.0...angular-4.0.1-rc.1) (2025-11-04)


### Bug Fixes

* **tooltip:** add openWith input, fix tooltip opening [#182](https://github.com/TEDI-Design-System/angular/issues/182) ([0c0469e](https://github.com/TEDI-Design-System/angular/commit/0c0469ead42d4e5e86389298d28c5d7207a69538))

# [4.0.0](https://github.com/TEDI-Design-System/angular/compare/angular-3.0.0...angular-4.0.0) (2025-10-30)

### Bug Fixes

- **publish:** run npm i to fix npm ci to fix publish ([ba87f80](https://github.com/TEDI-Design-System/angular/commit/ba87f807440759c6268b34a9763f1af463c69151))
- **tooltip:** fix merge conflicts [#22](https://github.com/TEDI-Design-System/angular/issues/22) ([0fb5eda](https://github.com/TEDI-Design-System/angular/commit/0fb5eda8ef645e32f0f3b79474788f4ffd2709f9))
- **tooltip:** fix tooltip positioning [#22](https://github.com/TEDI-Design-System/angular/issues/22) ([ac9c70f](https://github.com/TEDI-Design-System/angular/commit/ac9c70fadd1341a4be9a14b1e3bb8314259d21f4))

### Features

- **carousel:** add carousel [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([21b872f](https://github.com/TEDI-Design-System/angular/commit/21b872f3cc9d55b62bd0b7d6d1e65c98f2b016c3))
- **carousel:** add carousel component [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([fe193a9](https://github.com/TEDI-Design-System/angular/commit/fe193a97bf566b94f127aefd38ea870cbef11245))
- **carousel:** add figma link to story file [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([e138f9a](https://github.com/TEDI-Design-System/angular/commit/e138f9ace9fcb2f6107ef3d067fbc8ce51357c4d))
- **carousel:** add more tests [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([0e0f539](https://github.com/TEDI-Design-System/angular/commit/0e0f53968b5f280443d666b2e10ffc3047c83499))
- **carousel:** add tests [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([d5dbabb](https://github.com/TEDI-Design-System/angular/commit/d5dbabb785af16bc083372b9e00e4dc9a07be434))
- **carousel:** code improvement [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([9fea3e3](https://github.com/TEDI-Design-System/angular/commit/9fea3e3df392c71115326c9b3845e78197f35b47))
- **carousel:** fix test [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([4bad166](https://github.com/TEDI-Design-System/angular/commit/4bad166cd6bf90aee43c3f092a45c4f656590641))
- **carousel:** story improvements [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([61ebe4d](https://github.com/TEDI-Design-System/angular/commit/61ebe4d78104a0530aaf5d1dc38ae05ab7cc5699))
- **community-modal:** npm install -> Fix modal stories, add inputId to select [#640](https://github.com/TEDI-Design-System/angular/issues/640) ([f466269](https://github.com/TEDI-Design-System/angular/commit/f466269ab9b708ccc050a090f5fe8106cae3e59e))
- **community-select:** Add possibility to direct dropdown width with elementRef or null [#640](https://github.com/TEDI-Design-System/angular/issues/640) ([829cba4](https://github.com/TEDI-Design-System/angular/commit/829cba49e954017e2941c5d02e936f6df2ef0e1b))
- **community-select:** npm i + Fix dropdown opening with wrong scrollTop [#640](https://github.com/TEDI-Design-System/angular/issues/640) ([caea228](https://github.com/TEDI-Design-System/angular/commit/caea228c8503376048b3676a8849734a35358c7e))
- **community-select:** npm install again [#640](https://github.com/TEDI-Design-System/angular/issues/640) ([d26fbe2](https://github.com/TEDI-Design-System/angular/commit/d26fbe29eaeb66fc484b68eac277c718775f4112))
- **community-select:** Revert package-lock (seems to be bug after npm i) [#640](https://github.com/TEDI-Design-System/angular/issues/640) ([c863745](https://github.com/TEDI-Design-System/angular/commit/c8637455ca0e0f7fe03c83ccae14c5ee4d7e5525))
- **general:** angular 20 support [#163](https://github.com/TEDI-Design-System/angular/issues/163) ([#165](https://github.com/TEDI-Design-System/angular/issues/165)) ([2e262be](https://github.com/TEDI-Design-System/angular/commit/2e262be2678f43aae366a676e43414034b658b60))
- **various-changes:** add missing exports from file-dropzone ([e701aa6](https://github.com/TEDI-Design-System/angular/commit/e701aa697ab7521df913834260b37bcb90641db6))
- **various-changes:** better template for card padding story ([dee2ff7](https://github.com/TEDI-Design-System/angular/commit/dee2ff7605811a5cf5d95106c74b08042344d135))
- **various-changes:** change translation Lehe suurus -> Kuva Korraga ([274343d](https://github.com/TEDI-Design-System/angular/commit/274343d0fa5342bd1d346e46be368dbc95b77189))
- **various-changes:** fix card body not listening to padding inputs from parent element + storybook for the case ([f4f1317](https://github.com/TEDI-Design-System/angular/commit/f4f1317f8061524ae69f98067b4fb0b3bb89b6c0))
- **various-changes:** remove padding and margin around the arrow for input group ([5022e3b](https://github.com/TEDI-Design-System/angular/commit/5022e3bad4e4138198336e89b6ea94f6636fc140))

### BREAKING CHANGES

- **tooltip:** tooltip-content position props moved to tooltip parent component
- **tooltip:** sidenav item routerLink prop renamed to route

# [4.0.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-3.0.0...angular-4.0.0-rc.1) (2025-10-30)

### Bug Fixes

- **tooltip:** fix merge conflicts [#22](https://github.com/TEDI-Design-System/angular/issues/22) ([0fb5eda](https://github.com/TEDI-Design-System/angular/commit/0fb5eda8ef645e32f0f3b79474788f4ffd2709f9))
- **tooltip:** fix tooltip positioning [#22](https://github.com/TEDI-Design-System/angular/issues/22) ([ac9c70f](https://github.com/TEDI-Design-System/angular/commit/ac9c70fadd1341a4be9a14b1e3bb8314259d21f4))

### BREAKING CHANGES

- **tooltip:** tooltip-content position props moved to tooltip parent component
- **tooltip:** sidenav item routerLink prop renamed to route

### Bug Fixes

- **publish:** run npm i to fix npm ci to fix publish ([ba87f80](https://github.com/TEDI-Design-System/angular/commit/ba87f807440759c6268b34a9763f1af463c69151))

### Features

- **community-modal:** npm install -> Fix modal stories, add inputId to select [#640](https://github.com/TEDI-Design-System/angular/issues/640) ([f466269](https://github.com/TEDI-Design-System/angular/commit/f466269ab9b708ccc050a090f5fe8106cae3e59e))
- **community-select:** Add possibility to direct dropdown width with elementRef or null [#640](https://github.com/TEDI-Design-System/angular/issues/640) ([829cba4](https://github.com/TEDI-Design-System/angular/commit/829cba49e954017e2941c5d02e936f6df2ef0e1b))
- **community-select:** npm i + Fix dropdown opening with wrong scrollTop [#640](https://github.com/TEDI-Design-System/angular/issues/640) ([caea228](https://github.com/TEDI-Design-System/angular/commit/caea228c8503376048b3676a8849734a35358c7e))
- **community-select:** npm install again [#640](https://github.com/TEDI-Design-System/angular/issues/640) ([d26fbe2](https://github.com/TEDI-Design-System/angular/commit/d26fbe29eaeb66fc484b68eac277c718775f4112))
- **community-select:** Revert package-lock (seems to be bug after npm i) [#640](https://github.com/TEDI-Design-System/angular/issues/640) ([c863745](https://github.com/TEDI-Design-System/angular/commit/c8637455ca0e0f7fe03c83ccae14c5ee4d7e5525))
- **various-changes:** add missing exports from file-dropzone ([e701aa6](https://github.com/TEDI-Design-System/angular/commit/e701aa697ab7521df913834260b37bcb90641db6))
- **various-changes:** better template for card padding story ([dee2ff7](https://github.com/TEDI-Design-System/angular/commit/dee2ff7605811a5cf5d95106c74b08042344d135))
- **various-changes:** change translation Lehe suurus -> Kuva Korraga ([274343d](https://github.com/TEDI-Design-System/angular/commit/274343d0fa5342bd1d346e46be368dbc95b77189))
- **various-changes:** fix card body not listening to padding inputs from parent element + storybook for the case ([f4f1317](https://github.com/TEDI-Design-System/angular/commit/f4f1317f8061524ae69f98067b4fb0b3bb89b6c0))
- **various-changes:** remove padding and margin around the arrow for input group ([5022e3b](https://github.com/TEDI-Design-System/angular/commit/5022e3bad4e4138198336e89b6ea94f6636fc140))

# [3.1.0-rc.3](https://github.com/TEDI-Design-System/angular/compare/angular-3.1.0-rc.1...angular-3.1.0-rc.3) (2025-10-30)

### Features

- **general:** angular 20 support [#163](https://github.com/TEDI-Design-System/angular/issues/163) ([#165](https://github.com/TEDI-Design-System/angular/issues/165)) ([2e262be](https://github.com/TEDI-Design-System/angular/commit/2e262be2678f43aae366a676e43414034b658b60))

# [3.1.0-rc.2](https://github.com/TEDI-Design-System/angular/compare/angular-3.1.0-rc.1...angular-3.1.0-rc.2) (2025-10-30)

### Features

- **carousel:** add carousel [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([21b872f](https://github.com/TEDI-Design-System/angular/commit/21b872f3cc9d55b62bd0b7d6d1e65c98f2b016c3))
- **carousel:** add carousel component [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([fe193a9](https://github.com/TEDI-Design-System/angular/commit/fe193a97bf566b94f127aefd38ea870cbef11245))
- **carousel:** add figma link to story file [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([e138f9a](https://github.com/TEDI-Design-System/angular/commit/e138f9ace9fcb2f6107ef3d067fbc8ce51357c4d))
- **carousel:** add more tests [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([0e0f539](https://github.com/TEDI-Design-System/angular/commit/0e0f53968b5f280443d666b2e10ffc3047c83499))
- **carousel:** add tests [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([d5dbabb](https://github.com/TEDI-Design-System/angular/commit/d5dbabb785af16bc083372b9e00e4dc9a07be434))
- **carousel:** code improvement [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([9fea3e3](https://github.com/TEDI-Design-System/angular/commit/9fea3e3df392c71115326c9b3845e78197f35b47))
- **carousel:** fix test [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([4bad166](https://github.com/TEDI-Design-System/angular/commit/4bad166cd6bf90aee43c3f092a45c4f656590641))
- **carousel:** story improvements [#151](https://github.com/TEDI-Design-System/angular/issues/151) ([61ebe4d](https://github.com/TEDI-Design-System/angular/commit/61ebe4d78104a0530aaf5d1dc38ae05ab7cc5699))

# [3.1.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-3.0.0...angular-3.1.0-rc.1) (2025-10-30)

### Bug Fixes

- **alert,toast:** enhance accessibility, add titleElement prop to override default heading element, better Toast stories, add documentation [#1009](https://github.com/TEDI-Design-System/angular/issues/1009) ([#1126](https://github.com/TEDI-Design-System/angular/issues/1126)) ([f922907](https://github.com/TEDI-Design-System/angular/commit/f92290772259b8b3ff19a2cc5a1f1d9e9b24d610))
- **file-dropzone:** better error message [#860](https://github.com/TEDI-Design-System/angular/issues/860) ([90638d8](https://github.com/TEDI-Design-System/angular/commit/90638d8177485e52a0f8b0a1f61e9f53ab52fb12))
- **select:** fix label and placeholder accessibility [#1014](https://github.com/TEDI-Design-System/angular/issues/1014) ([#1130](https://github.com/TEDI-Design-System/angular/issues/1130)) ([649b52b](https://github.com/TEDI-Design-System/angular/commit/649b52b8b221293c7a9d5ad26695b4777e1bb94e))
- **separator:** fix stories for 9.1.4.10 criteria [#1007](https://github.com/TEDI-Design-System/angular/issues/1007) ([#1125](https://github.com/TEDI-Design-System/angular/issues/1125)) ([80d9ac8](https://github.com/TEDI-Design-System/angular/commit/80d9ac82ebb75418e1f2debd236b3ad5cedbf1d6))
- **textfield:** fix input param passing [#1132](https://github.com/TEDI-Design-System/angular/issues/1132) ([#1166](https://github.com/TEDI-Design-System/angular/issues/1166)) ([6380a9a](https://github.com/TEDI-Design-System/angular/commit/6380a9a82637ea360c4d0622799cc7591ef3486d))

### Code Refactoring

- **angular:** move Angular to standalone repo [#148](https://github.com/TEDI-Design-System/angular/issues/148) ([ce0dcfd](https://github.com/TEDI-Design-System/angular/commit/ce0dcfd02df7b88c389f7d1afe752545d5b63377))

### Features

- **file-dropzone:** add toggle for SI and IEC standards of showing filesize fix filesize [#860](https://github.com/TEDI-Design-System/angular/issues/860) ([162cae1](https://github.com/TEDI-Design-System/angular/commit/162cae130dabd4c9967165331d46c3fe36512a84))
- **timeline:** TEDI-Ready component [#1094](https://github.com/TEDI-Design-System/angular/issues/1094) ([#1122](https://github.com/TEDI-Design-System/angular/issues/1122)) ([c6e9fb4](https://github.com/TEDI-Design-System/angular/commit/c6e9fb44653b04dee705a9ffd2718045bc3d22ec))
- **vertical-stepper:** design changes and additional slot for info components [#512](https://github.com/TEDI-Design-System/angular/issues/512) ([#1131](https://github.com/TEDI-Design-System/angular/issues/1131)) ([1d4f0da](https://github.com/TEDI-Design-System/angular/commit/1d4f0da901e5810de64c4acaa4e566a445d4af18))

### BREAKING CHANGES

- **angular:** the package name has changed.
  Update all imports and dependencies to use the new package name.

# [3.0.0-rc.1](https://github.com/TEDI-Design-System/angular/compare/angular-2.5.0-rc.2...angular-3.0.0-rc.1) (2025-10-10)

### Code Refactoring

- **angular:** move Angular to standalone repo [#148](https://github.com/TEDI-Design-System/angular/issues/148) ([ce0dcfd](https://github.com/TEDI-Design-System/angular/commit/ce0dcfd02df7b88c389f7d1afe752545d5b63377))

### BREAKING CHANGES

- **angular:** the package name has changed.
  Update all imports and dependencies to use the new package name.

# [@tehik-ee/tedi-angular-v2.5.0-rc.2](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.5.0-rc.1...angular-2.5.0-rc.2) (2025-10-01)

### Bug Fixes

- **file-dropzone:** better error message [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([90638d8](https://github.com/TEHIK-EE/tedi-design-system/commit/90638d8177485e52a0f8b0a1f61e9f53ab52fb12))

### Features

- **file-dropzone:** add toggle for SI and IEC standards of showing filesize fix filesize [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([162cae1](https://github.com/TEHIK-EE/tedi-design-system/commit/162cae130dabd4c9967165331d46c3fe36512a84))

# [@tehik-ee/tedi-angular-v2.5.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.4.0...angular-2.5.0-rc.1) (2025-09-29)

### Features

- **timeline:** TEDI-Ready component [#1094](https://github.com/TEHIK-EE/tedi-design-system/issues/1094) ([#1122](https://github.com/TEHIK-EE/tedi-design-system/issues/1122)) ([c6e9fb4](https://github.com/TEHIK-EE/tedi-design-system/commit/c6e9fb44653b04dee705a9ffd2718045bc3d22ec))

# [@tehik-ee/tedi-angular-v2.4.0](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.3.0...angular-2.4.0) (2025-09-25)

### Bug Fixes

- **accordion:** fix conditionally rendered item collapse [#1040](https://github.com/TEHIK-EE/tedi-design-system/issues/1040) ([#1043](https://github.com/TEHIK-EE/tedi-design-system/issues/1043)) ([245b2d4](https://github.com/TEHIK-EE/tedi-design-system/commit/245b2d4fdd367b814b5adabf699914783d7e7bef))
- **file-dropzone:** add missing value accessor provider [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([2565eab](https://github.com/TEHIK-EE/tedi-design-system/commit/2565eab749127c3da0b4af9df8f69c23c40b54cb))
- **file-dropzone:** add variable to override error behaviour [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([40dc163](https://github.com/TEHIK-EE/tedi-design-system/commit/40dc163ac7dcc2f257eeab5c3e08620ec817aede))
- **file-dropzone:** fix controls on file-dropzone, fix first file validation display [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([d86a5d4](https://github.com/TEHIK-EE/tedi-design-system/commit/d86a5d40bf9cf0e5448210b78ca599722c65efeb))
- **file-dropzone:** remove duplicate multiple input [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([#1106](https://github.com/TEHIK-EE/tedi-design-system/issues/1106)) ([c7fbaad](https://github.com/TEHIK-EE/tedi-design-system/commit/c7fbaadecddeb79a9c40420ee5fb7818e8126ef5))
- **header-profile:** add translation [#1074](https://github.com/TEHIK-EE/tedi-design-system/issues/1074) ([#1075](https://github.com/TEHIK-EE/tedi-design-system/issues/1075)) ([ce7d536](https://github.com/TEHIK-EE/tedi-design-system/commit/ce7d536a797633b12ce52324baf3cb358368bbc0))
- **input-group:** do not generate a new id each render [#240](https://github.com/TEHIK-EE/tedi-design-system/issues/240) ([8cbf5c7](https://github.com/TEHIK-EE/tedi-design-system/commit/8cbf5c7d108cfb95b10571a46b5251d9eedafe65))
- **input-group:** fix incorrect edge rounding if only one suffix/affix is active [#240](https://github.com/TEHIK-EE/tedi-design-system/issues/240) ([e0ef8f9](https://github.com/TEHIK-EE/tedi-design-system/commit/e0ef8f922d487cc171a02826f65dc60b9a2b29f6))
- **input-group:** fix select styles changing breaking [#240](https://github.com/TEHIK-EE/tedi-design-system/issues/240) ([3d5c406](https://github.com/TEHIK-EE/tedi-design-system/commit/3d5c406cc59ec5017965800af83fd6bc859d9098))
- **input-group:** remove a style change moving the arrow to the right [#240](https://github.com/TEHIK-EE/tedi-design-system/issues/240) ([26e9c1f](https://github.com/TEHIK-EE/tedi-design-system/commit/26e9c1f1368cbf2b67e702aee7aacd2eb97937f3))
- **input-group:** use indexId import instead [#240](https://github.com/TEHIK-EE/tedi-design-system/issues/240) ([e55fa05](https://github.com/TEHIK-EE/tedi-design-system/commit/e55fa055a35f23fed23ded9151e87be1c4863d5d))

### Features

- **file-dropzone:** add slots for feedback, change around inputs, new story [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([5c920a1](https://github.com/TEHIK-EE/tedi-design-system/commit/5c920a1bd32dda4bb2f9898742db70dda2b5414c))
- **tabs, dropdown:** Add community tabs and dropdown [#656](https://github.com/TEHIK-EE/tedi-design-system/issues/656) [#697](https://github.com/TEHIK-EE/tedi-design-system/issues/697) ([37f9b7f](https://github.com/TEHIK-EE/tedi-design-system/commit/37f9b7f224d6450cf5b4297b3e87ffbd03113868))
- **tabs, dropdown:** Add keyboard support for tabs and dropdown [#656](https://github.com/TEHIK-EE/tedi-design-system/issues/656) [#697](https://github.com/TEHIK-EE/tedi-design-system/issues/697) ([c430dc4](https://github.com/TEHIK-EE/tedi-design-system/commit/c430dc4a33d7a3f0e93e2a459ee6ae55117ea4b0))
- **tabs, dropdown:** fix imports [#656](https://github.com/TEHIK-EE/tedi-design-system/issues/656) [#697](https://github.com/TEHIK-EE/tedi-design-system/issues/697) ([a2578b9](https://github.com/TEHIK-EE/tedi-design-system/commit/a2578b98975a99bd69ff6544f5e263e365342bd1))
- **tabs, dropdown:** Update stories [#656](https://github.com/TEHIK-EE/tedi-design-system/issues/656) [#697](https://github.com/TEHIK-EE/tedi-design-system/issues/697) ([0c98dfe](https://github.com/TEHIK-EE/tedi-design-system/commit/0c98dfeca00296c0eb31596d548458b18d20eff3))
- **tabs:** fix tabs keyboard navigation [#656](https://github.com/TEHIK-EE/tedi-design-system/issues/656) ([084d2e2](https://github.com/TEHIK-EE/tedi-design-system/commit/084d2e2082104fe9299cc2a33ae85d0e8add2ccf))
- **tabs:** small qa feedback [#656](https://github.com/TEHIK-EE/tedi-design-system/issues/656) ([bc2375d](https://github.com/TEHIK-EE/tedi-design-system/commit/bc2375d4b799cd3b63c73eb82ae0c03ffefa29ce))

# [@tehik-ee/tedi-angular-v2.4.0-rc.8](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.4.0-rc.7...angular-2.4.0-rc.8) (2025-09-25)

### Bug Fixes

- **file-dropzone:** add variable to override error behaviour [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([40dc163](https://github.com/TEHIK-EE/tedi-design-system/commit/40dc163ac7dcc2f257eeab5c3e08620ec817aede))
- **file-dropzone:** fix controls on file-dropzone, fix first file validation display [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([d86a5d4](https://github.com/TEHIK-EE/tedi-design-system/commit/d86a5d40bf9cf0e5448210b78ca599722c65efeb))

### Features

- **file-dropzone:** add slots for feedback, change around inputs, new story [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([5c920a1](https://github.com/TEHIK-EE/tedi-design-system/commit/5c920a1bd32dda4bb2f9898742db70dda2b5414c))

# [@tehik-ee/tedi-angular-v2.4.0-rc.7](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.4.0-rc.6...angular-2.4.0-rc.7) (2025-09-23)

### Bug Fixes

- **file-dropzone:** add missing value accessor provider [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([2565eab](https://github.com/TEHIK-EE/tedi-design-system/commit/2565eab749127c3da0b4af9df8f69c23c40b54cb))

# [@tehik-ee/tedi-angular-v2.4.0-rc.6](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.4.0-rc.5...angular-2.4.0-rc.6) (2025-09-23)

### Bug Fixes

- **file-dropzone:** remove duplicate multiple input [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([#1106](https://github.com/TEHIK-EE/tedi-design-system/issues/1106)) ([c7fbaad](https://github.com/TEHIK-EE/tedi-design-system/commit/c7fbaadecddeb79a9c40420ee5fb7818e8126ef5))

# [@tehik-ee/tedi-angular-v2.4.0-rc.5](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.4.0-rc.4...angular-2.4.0-rc.5) (2025-09-11)

### Bug Fixes

- **header-profile:** add translation [#1074](https://github.com/TEHIK-EE/tedi-design-system/issues/1074) ([#1075](https://github.com/TEHIK-EE/tedi-design-system/issues/1075)) ([ce7d536](https://github.com/TEHIK-EE/tedi-design-system/commit/ce7d536a797633b12ce52324baf3cb358368bbc0))

# [@tehik-ee/tedi-angular-v2.4.0-rc.4](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.4.0-rc.3...angular-2.4.0-rc.4) (2025-09-09)

### Features

- **tabs:** fix tabs keyboard navigation [#656](https://github.com/TEHIK-EE/tedi-design-system/issues/656) ([084d2e2](https://github.com/TEHIK-EE/tedi-design-system/commit/084d2e2082104fe9299cc2a33ae85d0e8add2ccf))

# [@tehik-ee/tedi-angular-v2.4.0-rc.3](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.4.0-rc.2...angular-2.4.0-rc.3) (2025-09-09)

### Bug Fixes

- **input-group:** remove a style change moving the arrow to the right [#240](https://github.com/TEHIK-EE/tedi-design-system/issues/240) ([26e9c1f](https://github.com/TEHIK-EE/tedi-design-system/commit/26e9c1f1368cbf2b67e702aee7aacd2eb97937f3))

# [@tehik-ee/tedi-angular-v2.4.0-rc.2](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.4.0-rc.1...angular-2.4.0-rc.2) (2025-09-09)

### Bug Fixes

- **input-group:** do not generate a new id each render [#240](https://github.com/TEHIK-EE/tedi-design-system/issues/240) ([8cbf5c7](https://github.com/TEHIK-EE/tedi-design-system/commit/8cbf5c7d108cfb95b10571a46b5251d9eedafe65))
- **input-group:** fix incorrect edge rounding if only one suffix/affix is active [#240](https://github.com/TEHIK-EE/tedi-design-system/issues/240) ([e0ef8f9](https://github.com/TEHIK-EE/tedi-design-system/commit/e0ef8f922d487cc171a02826f65dc60b9a2b29f6))
- **input-group:** fix select styles changing breaking [#240](https://github.com/TEHIK-EE/tedi-design-system/issues/240) ([3d5c406](https://github.com/TEHIK-EE/tedi-design-system/commit/3d5c406cc59ec5017965800af83fd6bc859d9098))
- **input-group:** use indexId import instead [#240](https://github.com/TEHIK-EE/tedi-design-system/issues/240) ([e55fa05](https://github.com/TEHIK-EE/tedi-design-system/commit/e55fa055a35f23fed23ded9151e87be1c4863d5d))

# [@tehik-ee/tedi-angular-v2.4.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.3.1-rc.1...angular-2.4.0-rc.1) (2025-09-09)

### Features

- **tabs, dropdown:** Add community tabs and dropdown [#656](https://github.com/TEHIK-EE/tedi-design-system/issues/656) [#697](https://github.com/TEHIK-EE/tedi-design-system/issues/697) ([37f9b7f](https://github.com/TEHIK-EE/tedi-design-system/commit/37f9b7f224d6450cf5b4297b3e87ffbd03113868))
- **tabs, dropdown:** Add keyboard support for tabs and dropdown [#656](https://github.com/TEHIK-EE/tedi-design-system/issues/656) [#697](https://github.com/TEHIK-EE/tedi-design-system/issues/697) ([c430dc4](https://github.com/TEHIK-EE/tedi-design-system/commit/c430dc4a33d7a3f0e93e2a459ee6ae55117ea4b0))
- **tabs, dropdown:** fix imports [#656](https://github.com/TEHIK-EE/tedi-design-system/issues/656) [#697](https://github.com/TEHIK-EE/tedi-design-system/issues/697) ([a2578b9](https://github.com/TEHIK-EE/tedi-design-system/commit/a2578b98975a99bd69ff6544f5e263e365342bd1))
- **tabs, dropdown:** Update stories [#656](https://github.com/TEHIK-EE/tedi-design-system/issues/656) [#697](https://github.com/TEHIK-EE/tedi-design-system/issues/697) ([0c98dfe](https://github.com/TEHIK-EE/tedi-design-system/commit/0c98dfeca00296c0eb31596d548458b18d20eff3))
- **tabs:** small qa feedback [#656](https://github.com/TEHIK-EE/tedi-design-system/issues/656) ([bc2375d](https://github.com/TEHIK-EE/tedi-design-system/commit/bc2375d4b799cd3b63c73eb82ae0c03ffefa29ce))

# [@tehik-ee/tedi-angular-v2.3.1-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.3.0...angular-2.3.1-rc.1) (2025-09-01)

### Bug Fixes

- **accordion:** fix conditionally rendered item collapse [#1040](https://github.com/TEHIK-EE/tedi-design-system/issues/1040) ([#1043](https://github.com/TEHIK-EE/tedi-design-system/issues/1043)) ([245b2d4](https://github.com/TEHIK-EE/tedi-design-system/commit/245b2d4fdd367b814b5adabf699914783d7e7bef))

# [@tehik-ee/tedi-angular-v2.3.0](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0...angular-2.3.0) (2025-08-28)

### Bug Fixes

- **alert:** add open input and output, hide alert when closed [#969](https://github.com/TEHIK-EE/tedi-design-system/issues/969) ([#970](https://github.com/TEHIK-EE/tedi-design-system/issues/970)) ([7907557](https://github.com/TEHIK-EE/tedi-design-system/commit/79075573d73c58ca8adea28bf6f2a4e2db9e0e37))
- **community-search:** Split search string by space and search all substrings [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([2ae9604](https://github.com/TEHIK-EE/tedi-design-system/commit/2ae96044ba2189cfccef87d21df1a0438e65fee3))
- **form-card-error:** with extra specificty, fix card error style [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([7a5c72c](https://github.com/TEHIK-EE/tedi-design-system/commit/7a5c72cdf63ab5bf5d26b9dbef27360746dfcef8))
- **header-profile:** use ngx-float-ui library instead of cdk, change popover [#965](https://github.com/TEHIK-EE/tedi-design-system/issues/965) ([#966](https://github.com/TEHIK-EE/tedi-design-system/issues/966)) ([f80f7a9](https://github.com/TEHIK-EE/tedi-design-system/commit/f80f7a9577bffdf246460078280d1913545f56de))
- **status-badge-no-status:** add missing support for status badge without indicator ([#980](https://github.com/TEHIK-EE/tedi-design-system/issues/980)) ([0fba146](https://github.com/TEHIK-EE/tedi-design-system/commit/0fba1461ee1e0c3417f4aaf7915e95ca315b3555)), closes [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814)
- **storybook:** fix storybook stories and structure [#987](https://github.com/TEHIK-EE/tedi-design-system/issues/987) ([#1029](https://github.com/TEHIK-EE/tedi-design-system/issues/1029)) ([db691f1](https://github.com/TEHIK-EE/tedi-design-system/commit/db691f1610e6d3122412539beae557122d2a84a9))

### Features

- **choice-group-variant-export:** export ChoicegroupVariant type from the directive ([09053cb](https://github.com/TEHIK-EE/tedi-design-system/commit/09053cb041e615b440fd744c1ab93334be9da0a8))
- **timeline:** add timeline component [#1036](https://github.com/TEHIK-EE/tedi-design-system/issues/1036) ([#1041](https://github.com/TEHIK-EE/tedi-design-system/issues/1041)) ([83c184c](https://github.com/TEHIK-EE/tedi-design-system/commit/83c184cda9cfa2834becae05cad47557f6ea4730))

# [@tehik-ee/tedi-angular-v2.3.0-rc.7](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.3.0-rc.6...angular-2.3.0-rc.7) (2025-08-28)

### Features

- **timeline:** add timeline component [#1036](https://github.com/TEHIK-EE/tedi-design-system/issues/1036) ([#1041](https://github.com/TEHIK-EE/tedi-design-system/issues/1041)) ([83c184c](https://github.com/TEHIK-EE/tedi-design-system/commit/83c184cda9cfa2834becae05cad47557f6ea4730))

# [@tehik-ee/tedi-angular-v2.3.0-rc.6](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.3.0-rc.5...angular-2.3.0-rc.6) (2025-08-28)

### Bug Fixes

- **status-badge-no-status:** add missing support for status badge without indicator ([#980](https://github.com/TEHIK-EE/tedi-design-system/issues/980)) ([0fba146](https://github.com/TEHIK-EE/tedi-design-system/commit/0fba1461ee1e0c3417f4aaf7915e95ca315b3555)), closes [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814)

# [@tehik-ee/tedi-angular-v2.3.0-rc.5](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.3.0-rc.4...angular-2.3.0-rc.5) (2025-08-27)

### Bug Fixes

- **storybook:** fix storybook stories and structure [#987](https://github.com/TEHIK-EE/tedi-design-system/issues/987) ([#1029](https://github.com/TEHIK-EE/tedi-design-system/issues/1029)) ([db691f1](https://github.com/TEHIK-EE/tedi-design-system/commit/db691f1610e6d3122412539beae557122d2a84a9))

# [@tehik-ee/tedi-angular-v2.3.0-rc.4](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.3.0-rc.3...angular-2.3.0-rc.4) (2025-08-14)

### Bug Fixes

- **alert:** add open input and output, hide alert when closed [#969](https://github.com/TEHIK-EE/tedi-design-system/issues/969) ([#970](https://github.com/TEHIK-EE/tedi-design-system/issues/970)) ([7907557](https://github.com/TEHIK-EE/tedi-design-system/commit/79075573d73c58ca8adea28bf6f2a4e2db9e0e37))

# [@tehik-ee/tedi-angular-v2.3.0-rc.3](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.3.0-rc.2...angular-2.3.0-rc.3) (2025-08-11)

### Bug Fixes

- **community-search:** Split search string by space and search all substrings [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([2ae9604](https://github.com/TEHIK-EE/tedi-design-system/commit/2ae96044ba2189cfccef87d21df1a0438e65fee3))

# [@tehik-ee/tedi-angular-v2.3.0-rc.2](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.3.0-rc.1...angular-2.3.0-rc.2) (2025-08-07)

### Bug Fixes

- **header-profile:** use ngx-float-ui library instead of cdk, change popover [#965](https://github.com/TEHIK-EE/tedi-design-system/issues/965) ([#966](https://github.com/TEHIK-EE/tedi-design-system/issues/966)) ([f80f7a9](https://github.com/TEHIK-EE/tedi-design-system/commit/f80f7a9577bffdf246460078280d1913545f56de))

# [@tehik-ee/tedi-angular-v2.3.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.1-rc.1...angular-2.3.0-rc.1) (2025-08-05)

### Features

- **choice-group-variant-export:** export ChoicegroupVariant type from the directive ([09053cb](https://github.com/TEHIK-EE/tedi-design-system/commit/09053cb041e615b440fd744c1ab93334be9da0a8))

# [@tehik-ee/tedi-angular-v2.2.1-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0...angular-2.2.1-rc.1) (2025-08-01)

### Bug Fixes

- **form-card-error:** with extra specificty, fix card error style [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([7a5c72c](https://github.com/TEHIK-EE/tedi-design-system/commit/7a5c72cdf63ab5bf5d26b9dbef27360746dfcef8))

# [@tehik-ee/tedi-angular-v2.2.0](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.1.1...angular-2.2.0) (2025-07-31)

### Bug Fixes

- **button:** fix button nodes [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([8401095](https://github.com/TEHIK-EE/tedi-design-system/commit/8401095f4d21b30b051aefa74c9f46d3d550b027))
- **button:** fix button padding [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([1270bc2](https://github.com/TEHIK-EE/tedi-design-system/commit/1270bc2c717feae8bd31c005f916a1bf284e46f0))
- **button:** fix projected content state changes [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([6c8b57d](https://github.com/TEHIK-EE/tedi-design-system/commit/6c8b57d85d8453bced894109e777da163f1ee03c))
- **button:** neutral button styles [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([c405eb3](https://github.com/TEHIK-EE/tedi-design-system/commit/c405eb365d328e2a4c3edcbbfe4af5d929e974a7))
- **community-search:** Add label/feedbackText + form states [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([9f18656](https://github.com/TEHIK-EE/tedi-design-system/commit/9f18656e0ac825f050d05e6d748e92af65eea957))
- **community-search:** Add ontouched event on input blur [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([4772ba1](https://github.com/TEHIK-EE/tedi-design-system/commit/4772ba1b830235eceebc95e9cad2bc127cee6e73))
- **community-search:** Added loader for search with button [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([f14046b](https://github.com/TEHIK-EE/tedi-design-system/commit/f14046b1d4a4e75fd6fc072a254ba6c390732664))
- **community-search:** Fix large search with button without text height [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([ccd71d6](https://github.com/TEHIK-EE/tedi-design-system/commit/ccd71d6f9e53320669c03ac7fcd5e3ec4cea2925))
- **community-search:** Fixed buttons and added loader + index [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([#933](https://github.com/TEHIK-EE/tedi-design-system/issues/933)) ([18132f9](https://github.com/TEHIK-EE/tedi-design-system/commit/18132f980fb146aa24d301c803bfbc50fa4ce57d)), closes [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640)
- **community-search:** Handle overlay open + clearevent + bind inputChange [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([ae29e10](https://github.com/TEHIK-EE/tedi-design-system/commit/ae29e10d2831619b16f7b584d9357ceb4e71812e))
- **community-search:** set CVA disabled state [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([f9bfa4f](https://github.com/TEHIK-EE/tedi-design-system/commit/f9bfa4f3ebadba4508f8da47fc8564e070ac5b58))
- **community-search:** Small css fix, removed doubled align [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([a006f30](https://github.com/TEHIK-EE/tedi-design-system/commit/a006f30e6fb331584e9306d27bce02948316ea5c))
- **file-dropzone:** change import of translate service [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([215ac0e](https://github.com/TEHIK-EE/tedi-design-system/commit/215ac0ed508337e203e467ef6601e970f59dc59e))
- **header:** fix header-language component [#945](https://github.com/TEHIK-EE/tedi-design-system/issues/945) ([#946](https://github.com/TEHIK-EE/tedi-design-system/issues/946)) ([99d8309](https://github.com/TEHIK-EE/tedi-design-system/commit/99d830987a673977f4ecd7e4d423f558fe6bc512))
- **modal:** Added scrollbar and cdkScrollable directive to modal content [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([7192044](https://github.com/TEHIK-EE/tedi-design-system/commit/71920449f6c8f6ed0ca903eeae6bdf104e0d1060))
- **modal:** Better content projection for modal header [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([2c07120](https://github.com/TEHIK-EE/tedi-design-system/commit/2c071204887aabff93a35975765b11e1e7a916d5))
- **modal:** Fixed modal content projection [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([de0f77a](https://github.com/TEHIK-EE/tedi-design-system/commit/de0f77a7f34cb62194f36ba65d4aec281b791999))

### Features

- **card:** export card padding type [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([98c801d](https://github.com/TEHIK-EE/tedi-design-system/commit/98c801dfad9d8b0d6d9446c1f83d44ef4a3d0bf0))
- **community-multiselect:** Add clearable tags method to clear options [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([e731f8b](https://github.com/TEHIK-EE/tedi-design-system/commit/e731f8bef88673e33dd1418f128a3a8ec696b2c0))
- **community-multiselect:** Added a comment [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([dc2c5ce](https://github.com/TEHIK-EE/tedi-design-system/commit/dc2c5ce09e48f3cee0d136401ad114cd8a99604f))
- **community-multiselect:** Code review fixes [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([0f64173](https://github.com/TEHIK-EE/tedi-design-system/commit/0f64173c8a9b9b28d71bb81f9b2688b328c49d3e))
- **community-multiselect:** Fix "select-all" and "select-group" keyboard navigation [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([1a43ec5](https://github.com/TEHIK-EE/tedi-design-system/commit/1a43ec5ec254b4432b86725316327dd9a7848ccc))
- **community-multiselect:** Fix rc8 not building [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([d8c7cc2](https://github.com/TEHIK-EE/tedi-design-system/commit/d8c7cc279b2062cc273e9699e06245304b68dabd))
- **community-multiselect:** rewrite select to use cdkListbox and cdkOverlay [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([61857c9](https://github.com/TEHIK-EE/tedi-design-system/commit/61857c90df0fb387b17bbf692114ca5cd637b040))
- **community-multiselect:** Translate select-all and add no-options case [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([ef8064d](https://github.com/TEHIK-EE/tedi-design-system/commit/ef8064d6dcca8b9785cb29e9be2024e50f9ed91e))
- **community-select:** change CVA value from string[] (cdkListbox) to string [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([8e6a9a0](https://github.com/TEHIK-EE/tedi-design-system/commit/8e6a9a0911af35880f03b37480cc7fb75664f3ea))
- **community-select:** Separated single and multiselect stories + "clearable" input [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([7bb4b17](https://github.com/TEHIK-EE/tedi-design-system/commit/7bb4b1786624542a49be9409bbdf761eca073f45))
- **community-select:** Show controlValueAccessor value on single- and multiselect [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([ad4f386](https://github.com/TEHIK-EE/tedi-design-system/commit/ad4f38630c98bdb9bed355b353d07f9d1e95dfd2))
- **community-select:** Single select empty value NULL [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([7672341](https://github.com/TEHIK-EE/tedi-design-system/commit/7672341456581f84205c09be82ce32001427b419))
- **file-dropzone:** add file dropzone & edit .eslintrc to fix eslint/prettier conflict [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([fdd353f](https://github.com/TEHIK-EE/tedi-design-system/commit/fdd353fca0c9b02c2fb2e2db952a4989ca34e502))
- **header:** add TEDI-Ready component [#955](https://github.com/TEHIK-EE/tedi-design-system/issues/955) ([#956](https://github.com/TEHIK-EE/tedi-design-system/issues/956)) ([e962f98](https://github.com/TEHIK-EE/tedi-design-system/commit/e962f981266dd9affae2483ecf10128bebcc7b40))
- **header:** Community header [#883](https://github.com/TEHIK-EE/tedi-design-system/issues/883) ([#939](https://github.com/TEHIK-EE/tedi-design-system/issues/939)) ([2b0e1b7](https://github.com/TEHIK-EE/tedi-design-system/commit/2b0e1b720523ef1762bbc5e94ebe06ddacc8c3ca)), closes [#933](https://github.com/TEHIK-EE/tedi-design-system/issues/933)
- **pagination:** Create community pagination [#641](https://github.com/TEHIK-EE/tedi-design-system/issues/641) ([#917](https://github.com/TEHIK-EE/tedi-design-system/issues/917)) ([f9aea6a](https://github.com/TEHIK-EE/tedi-design-system/commit/f9aea6a22544dac45bd2398535045b54252f1e07))
- **popover:** add TEDI-Ready component [#925](https://github.com/TEHIK-EE/tedi-design-system/issues/925) ([#953](https://github.com/TEHIK-EE/tedi-design-system/issues/953)) ([89a2eaf](https://github.com/TEHIK-EE/tedi-design-system/commit/89a2eaf7f17306e640d8bc37ff775abff47f12e0))
- **separator:** add TEDI-Ready separator [#949](https://github.com/TEHIK-EE/tedi-design-system/issues/949) ([#954](https://github.com/TEHIK-EE/tedi-design-system/issues/954)) ([c3fb31f](https://github.com/TEHIK-EE/tedi-design-system/commit/c3fb31fd981cab085950e04b65ab6dba4ef41c32))
- **sidenav:** Angular TEDI-Ready ([#880](https://github.com/TEHIK-EE/tedi-design-system/issues/880)) ([cce71f5](https://github.com/TEHIK-EE/tedi-design-system/commit/cce71f59ab6416aaf57735c8f552f1f4c71a6bd1)), closes [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#900](https://github.com/TEHIK-EE/tedi-design-system/issues/900) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851)
- **table:** add cdkScrollable to table scroll [#775](https://github.com/TEHIK-EE/tedi-design-system/issues/775) ([a6a0df7](https://github.com/TEHIK-EE/tedi-design-system/commit/a6a0df78343f3ae92222ae947fe68a9e4568295b))
- **table:** create table styles provider [#775](https://github.com/TEHIK-EE/tedi-design-system/issues/775) ([cc1dac3](https://github.com/TEHIK-EE/tedi-design-system/commit/cc1dac3c4007ea169bbce2e94f2b6a2e702bcaac))

# [@tehik-ee/tedi-angular-v2.2.0-rc.22](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.21...angular-2.2.0-rc.22) (2025-07-31)

### Features

- **header:** add TEDI-Ready component [#955](https://github.com/TEHIK-EE/tedi-design-system/issues/955) ([#956](https://github.com/TEHIK-EE/tedi-design-system/issues/956)) ([e962f98](https://github.com/TEHIK-EE/tedi-design-system/commit/e962f981266dd9affae2483ecf10128bebcc7b40))

# [@tehik-ee/tedi-angular-v2.2.0-rc.21](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.20...angular-2.2.0-rc.21) (2025-07-31)

### Features

- **separator:** add TEDI-Ready separator [#949](https://github.com/TEHIK-EE/tedi-design-system/issues/949) ([#954](https://github.com/TEHIK-EE/tedi-design-system/issues/954)) ([c3fb31f](https://github.com/TEHIK-EE/tedi-design-system/commit/c3fb31fd981cab085950e04b65ab6dba4ef41c32))

# [@tehik-ee/tedi-angular-v2.2.0-rc.20](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.19...angular-2.2.0-rc.20) (2025-07-31)

### Features

- **popover:** add TEDI-Ready component [#925](https://github.com/TEHIK-EE/tedi-design-system/issues/925) ([#953](https://github.com/TEHIK-EE/tedi-design-system/issues/953)) ([89a2eaf](https://github.com/TEHIK-EE/tedi-design-system/commit/89a2eaf7f17306e640d8bc37ff775abff47f12e0))

# [@tehik-ee/tedi-angular-v2.2.0-rc.19](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.18...angular-2.2.0-rc.19) (2025-07-31)

### Bug Fixes

- **file-dropzone:** change import of translate service [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([215ac0e](https://github.com/TEHIK-EE/tedi-design-system/commit/215ac0ed508337e203e467ef6601e970f59dc59e))

### Features

- **file-dropzone:** add file dropzone & edit .eslintrc to fix eslint/prettier conflict [#860](https://github.com/TEHIK-EE/tedi-design-system/issues/860) ([fdd353f](https://github.com/TEHIK-EE/tedi-design-system/commit/fdd353fca0c9b02c2fb2e2db952a4989ca34e502))

# [@tehik-ee/tedi-angular-v2.2.0-rc.18](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.17...angular-2.2.0-rc.18) (2025-07-29)

### Bug Fixes

- **community-search:** Add ontouched event on input blur [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([4772ba1](https://github.com/TEHIK-EE/tedi-design-system/commit/4772ba1b830235eceebc95e9cad2bc127cee6e73))

# [@tehik-ee/tedi-angular-v2.2.0-rc.17](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.16...angular-2.2.0-rc.17) (2025-07-28)

### Bug Fixes

- **community-search:** Fix large search with button without text height [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([ccd71d6](https://github.com/TEHIK-EE/tedi-design-system/commit/ccd71d6f9e53320669c03ac7fcd5e3ec4cea2925))
- **community-search:** set CVA disabled state [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([f9bfa4f](https://github.com/TEHIK-EE/tedi-design-system/commit/f9bfa4f3ebadba4508f8da47fc8564e070ac5b58))

# [@tehik-ee/tedi-angular-v2.2.0-rc.16](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.15...angular-2.2.0-rc.16) (2025-07-28)

### Bug Fixes

- **header:** fix header-language component [#945](https://github.com/TEHIK-EE/tedi-design-system/issues/945) ([#946](https://github.com/TEHIK-EE/tedi-design-system/issues/946)) ([99d8309](https://github.com/TEHIK-EE/tedi-design-system/commit/99d830987a673977f4ecd7e4d423f558fe6bc512))

# [@tehik-ee/tedi-angular-v2.2.0-rc.15](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.14...angular-2.2.0-rc.15) (2025-07-21)

### Features

- **community-select:** change CVA value from string[] (cdkListbox) to string [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([8e6a9a0](https://github.com/TEHIK-EE/tedi-design-system/commit/8e6a9a0911af35880f03b37480cc7fb75664f3ea))
- **community-select:** Separated single and multiselect stories + "clearable" input [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([7bb4b17](https://github.com/TEHIK-EE/tedi-design-system/commit/7bb4b1786624542a49be9409bbdf761eca073f45))
- **community-select:** Show controlValueAccessor value on single- and multiselect [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([ad4f386](https://github.com/TEHIK-EE/tedi-design-system/commit/ad4f38630c98bdb9bed355b353d07f9d1e95dfd2))
- **community-select:** Single select empty value NULL [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([7672341](https://github.com/TEHIK-EE/tedi-design-system/commit/7672341456581f84205c09be82ce32001427b419))

# [@tehik-ee/tedi-angular-v2.2.0-rc.14](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.13...angular-2.2.0-rc.14) (2025-07-16)

### Features

- **table:** add cdkScrollable to table scroll [#775](https://github.com/TEHIK-EE/tedi-design-system/issues/775) ([a6a0df7](https://github.com/TEHIK-EE/tedi-design-system/commit/a6a0df78343f3ae92222ae947fe68a9e4568295b))
- **table:** create table styles provider [#775](https://github.com/TEHIK-EE/tedi-design-system/issues/775) ([cc1dac3](https://github.com/TEHIK-EE/tedi-design-system/commit/cc1dac3c4007ea169bbce2e94f2b6a2e702bcaac))

# [@tehik-ee/tedi-angular-v2.2.0-rc.13](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.12...angular-2.2.0-rc.13) (2025-07-16)

### Bug Fixes

- **community-search:** Add label/feedbackText + form states [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([9f18656](https://github.com/TEHIK-EE/tedi-design-system/commit/9f18656e0ac825f050d05e6d748e92af65eea957))
- **community-search:** Added loader for search with button [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([f14046b](https://github.com/TEHIK-EE/tedi-design-system/commit/f14046b1d4a4e75fd6fc072a254ba6c390732664))
- **community-search:** Handle overlay open + clearevent + bind inputChange [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([ae29e10](https://github.com/TEHIK-EE/tedi-design-system/commit/ae29e10d2831619b16f7b584d9357ceb4e71812e))
- **community-search:** Small css fix, removed doubled align [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([a006f30](https://github.com/TEHIK-EE/tedi-design-system/commit/a006f30e6fb331584e9306d27bce02948316ea5c))

# [@tehik-ee/tedi-angular-v2.2.0-rc.12](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.11...angular-2.2.0-rc.12) (2025-07-15)

### Features

- **header:** Community header [#883](https://github.com/TEHIK-EE/tedi-design-system/issues/883) ([#939](https://github.com/TEHIK-EE/tedi-design-system/issues/939)) ([2b0e1b7](https://github.com/TEHIK-EE/tedi-design-system/commit/2b0e1b720523ef1762bbc5e94ebe06ddacc8c3ca)), closes [#933](https://github.com/TEHIK-EE/tedi-design-system/issues/933)

# [@tehik-ee/tedi-angular-v2.2.0-rc.11](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.10...angular-2.2.0-rc.11) (2025-07-11)

### Bug Fixes

- **community-search:** Fixed buttons and added loader + index [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([#933](https://github.com/TEHIK-EE/tedi-design-system/issues/933)) ([18132f9](https://github.com/TEHIK-EE/tedi-design-system/commit/18132f980fb146aa24d301c803bfbc50fa4ce57d)), closes [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640)

# [@tehik-ee/tedi-angular-v2.2.0-rc.10](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.9...angular-2.2.0-rc.10) (2025-07-09)

### Features

- **community-multiselect:** Translate select-all and add no-options case [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([ef8064d](https://github.com/TEHIK-EE/tedi-design-system/commit/ef8064d6dcca8b9785cb29e9be2024e50f9ed91e))

# [@tehik-ee/tedi-angular-v2.2.0-rc.9](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.8...angular-2.2.0-rc.9) (2025-07-09)

### Features

- **community-multiselect:** Fix rc8 not building [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([d8c7cc2](https://github.com/TEHIK-EE/tedi-design-system/commit/d8c7cc279b2062cc273e9699e06245304b68dabd))

# [@tehik-ee/tedi-angular-v2.2.0-rc.8](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.7...angular-2.2.0-rc.8) (2025-07-08)

### Features

- **community-multiselect:** Add clearable tags method to clear options [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([e731f8b](https://github.com/TEHIK-EE/tedi-design-system/commit/e731f8bef88673e33dd1418f128a3a8ec696b2c0))
- **community-multiselect:** Added a comment [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([dc2c5ce](https://github.com/TEHIK-EE/tedi-design-system/commit/dc2c5ce09e48f3cee0d136401ad114cd8a99604f))
- **community-multiselect:** Code review fixes [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([0f64173](https://github.com/TEHIK-EE/tedi-design-system/commit/0f64173c8a9b9b28d71bb81f9b2688b328c49d3e))
- **community-multiselect:** Fix "select-all" and "select-group" keyboard navigation [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([1a43ec5](https://github.com/TEHIK-EE/tedi-design-system/commit/1a43ec5ec254b4432b86725316327dd9a7848ccc))
- **community-multiselect:** rewrite select to use cdkListbox and cdkOverlay [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([61857c9](https://github.com/TEHIK-EE/tedi-design-system/commit/61857c90df0fb387b17bbf692114ca5cd637b040))

# [@tehik-ee/tedi-angular-v2.2.0-rc.7](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.6...angular-2.2.0-rc.7) (2025-07-08)

### Bug Fixes

- **angular-animations:** move to peer dependency, change get started story [#911](https://github.com/TEHIK-EE/tedi-design-system/issues/911) ([377c8e1](https://github.com/TEHIK-EE/tedi-design-system/commit/377c8e198b2a8dd05c68007f6d6b6881816ecd3d))

# [@tehik-ee/tedi-angular-v2.2.0-rc.6](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.5...angular-2.2.0-rc.6) (2025-07-07)

### Bug Fixes

- **modal:** Better content projection for modal header [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([2c07120](https://github.com/TEHIK-EE/tedi-design-system/commit/2c071204887aabff93a35975765b11e1e7a916d5))
- **modal:** Fixed modal content projection [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([de0f77a](https://github.com/TEHIK-EE/tedi-design-system/commit/de0f77a7f34cb62194f36ba65d4aec281b791999))

# [@tehik-ee/tedi-angular-v2.2.0-rc.5](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.4...angular-2.2.0-rc.5) (2025-07-04)

### Bug Fixes

- **modal:** Added scrollbar and cdkScrollable directive to modal content [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([7192044](https://github.com/TEHIK-EE/tedi-design-system/commit/71920449f6c8f6ed0ca903eeae6bdf104e0d1060))

# [@tehik-ee/tedi-angular-v2.2.0-rc.4](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.3...angular-2.2.0-rc.4) (2025-07-02)

### Features

- **pagination:** Create community pagination [#641](https://github.com/TEHIK-EE/tedi-design-system/issues/641) ([#917](https://github.com/TEHIK-EE/tedi-design-system/issues/917)) ([f9aea6a](https://github.com/TEHIK-EE/tedi-design-system/commit/f9aea6a22544dac45bd2398535045b54252f1e07))

# [@tehik-ee/tedi-angular-v2.2.0-rc.3](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.2...angular-2.2.0-rc.3) (2025-07-02)

### Features

- **card:** export card padding type [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([98c801d](https://github.com/TEHIK-EE/tedi-design-system/commit/98c801dfad9d8b0d6d9446c1f83d44ef4a3d0bf0))
- **pagination:** Create community pagination [#641](https://github.com/TEHIK-EE/tedi-design-system/issues/641) ([#917](https://github.com/TEHIK-EE/tedi-design-system/issues/917)) ([f9aea6a](https://github.com/TEHIK-EE/tedi-design-system/commit/f9aea6a22544dac45bd2398535045b54252f1e07))

# [@tehik-ee/tedi-angular-v2.2.0-rc.2](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.1...angular-2.2.0-rc.2) (2025-07-02)

### Bug Fixes

- **button:** fix button nodes [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([8401095](https://github.com/TEHIK-EE/tedi-design-system/commit/8401095f4d21b30b051aefa74c9f46d3d550b027))
- **button:** fix button padding [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([1270bc2](https://github.com/TEHIK-EE/tedi-design-system/commit/1270bc2c717feae8bd31c005f916a1bf284e46f0))
- **button:** fix projected content state changes [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([6c8b57d](https://github.com/TEHIK-EE/tedi-design-system/commit/6c8b57d85d8453bced894109e777da163f1ee03c))
- **button:** neutral button styles [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([c405eb3](https://github.com/TEHIK-EE/tedi-design-system/commit/c405eb365d328e2a4c3edcbbfe4af5d929e974a7))

### Features

- **card:** export card padding type [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([98c801d](https://github.com/TEHIK-EE/tedi-design-system/commit/98c801dfad9d8b0d6d9446c1f83d44ef4a3d0bf0))
- **pagination:** Create community pagination [#641](https://github.com/TEHIK-EE/tedi-design-system/issues/641) ([#917](https://github.com/TEHIK-EE/tedi-design-system/issues/917)) ([f9aea6a](https://github.com/TEHIK-EE/tedi-design-system/commit/f9aea6a22544dac45bd2398535045b54252f1e07))

# [@tehik-ee/tedi-angular-v2.2.0-rc.2](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.1...angular-2.2.0-rc.2) (2025-07-02)

### Bug Fixes

- **button:** fix button nodes [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([8401095](https://github.com/TEHIK-EE/tedi-design-system/commit/8401095f4d21b30b051aefa74c9f46d3d550b027))
- **button:** fix button padding [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([1270bc2](https://github.com/TEHIK-EE/tedi-design-system/commit/1270bc2c717feae8bd31c005f916a1bf284e46f0))
- **button:** fix projected content state changes [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([6c8b57d](https://github.com/TEHIK-EE/tedi-design-system/commit/6c8b57d85d8453bced894109e777da163f1ee03c))
- **button:** neutral button styles [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([c405eb3](https://github.com/TEHIK-EE/tedi-design-system/commit/c405eb365d328e2a4c3edcbbfe4af5d929e974a7))

### Features

- **card:** export card padding type [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([98c801d](https://github.com/TEHIK-EE/tedi-design-system/commit/98c801dfad9d8b0d6d9446c1f83d44ef4a3d0bf0))
- **pagination:** Create community pagination [#641](https://github.com/TEHIK-EE/tedi-design-system/issues/641) ([#917](https://github.com/TEHIK-EE/tedi-design-system/issues/917)) ([f9aea6a](https://github.com/TEHIK-EE/tedi-design-system/commit/f9aea6a22544dac45bd2398535045b54252f1e07))

# [@tehik-ee/tedi-angular-v2.2.0-rc.2](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.1...angular-2.2.0-rc.2) (2025-07-02)

### Bug Fixes

- **button:** fix button nodes [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([8401095](https://github.com/TEHIK-EE/tedi-design-system/commit/8401095f4d21b30b051aefa74c9f46d3d550b027))
- **button:** fix button padding [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([1270bc2](https://github.com/TEHIK-EE/tedi-design-system/commit/1270bc2c717feae8bd31c005f916a1bf284e46f0))
- **button:** fix projected content state changes [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([6c8b57d](https://github.com/TEHIK-EE/tedi-design-system/commit/6c8b57d85d8453bced894109e777da163f1ee03c))
- **button:** neutral button styles [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([c405eb3](https://github.com/TEHIK-EE/tedi-design-system/commit/c405eb365d328e2a4c3edcbbfe4af5d929e974a7))

### Features

- **card:** export card padding type [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([98c801d](https://github.com/TEHIK-EE/tedi-design-system/commit/98c801dfad9d8b0d6d9446c1f83d44ef4a3d0bf0))

# [@tehik-ee/tedi-angular-v2.2.0-rc.2](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.2.0-rc.1...angular-2.2.0-rc.2) (2025-07-02)

### Bug Fixes

- **button:** fix button nodes [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([8401095](https://github.com/TEHIK-EE/tedi-design-system/commit/8401095f4d21b30b051aefa74c9f46d3d550b027))
- **button:** fix button padding [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([1270bc2](https://github.com/TEHIK-EE/tedi-design-system/commit/1270bc2c717feae8bd31c005f916a1bf284e46f0))
- **button:** fix projected content state changes [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([6c8b57d](https://github.com/TEHIK-EE/tedi-design-system/commit/6c8b57d85d8453bced894109e777da163f1ee03c))
- **button:** neutral button styles [#902](https://github.com/TEHIK-EE/tedi-design-system/issues/902) ([c405eb3](https://github.com/TEHIK-EE/tedi-design-system/commit/c405eb365d328e2a4c3edcbbfe4af5d929e974a7))

# [@tehik-ee/tedi-angular-v2.2.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.1.0...angular-2.2.0-rc.1) (2025-06-26)

### Features

- **sidenav:** Angular TEDI-Ready ([#880](https://github.com/TEHIK-EE/tedi-design-system/issues/880)) ([cce71f5](https://github.com/TEHIK-EE/tedi-design-system/commit/cce71f59ab6416aaf57735c8f552f1f4c71a6bd1)), closes [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#900](https://github.com/TEHIK-EE/tedi-design-system/issues/900) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851) [#851](https://github.com/TEHIK-EE/tedi-design-system/issues/851)

# [@tehik-ee/tedi-angular-v2.1.0](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.0.1...angular-2.1.0) (2025-06-26)

### Bug Fixes

- **collapse:** Collapse randomuuid not found bugfix [#866](https://github.com/TEHIK-EE/tedi-design-system/issues/866) ([#867](https://github.com/TEHIK-EE/tedi-design-system/issues/867)) ([9944620](https://github.com/TEHIK-EE/tedi-design-system/commit/99446203f25a16ee4583f4c006e07d0346b9348d))
- **inputgroup:** Style fixes [#747](https://github.com/TEHIK-EE/tedi-design-system/issues/747) ([#882](https://github.com/TEHIK-EE/tedi-design-system/issues/882)) ([579d8d1](https://github.com/TEHIK-EE/tedi-design-system/commit/579d8d12361352569437d7f065d97b4fcd08883f))
- **modal:** fix community modal [#837](https://github.com/TEHIK-EE/tedi-design-system/issues/837) ([13b5556](https://github.com/TEHIK-EE/tedi-design-system/commit/13b5556374c3ed179034d17848f71fd819603c86))
- **modal:** limit Modal maxWidth typing to valid breakpoints [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([184be45](https://github.com/TEHIK-EE/tedi-design-system/commit/184be452cda06640cd417b0114a259df5c06ac1a))
- **modal:** remove of untagged template literals for compatibility [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([f9977e9](https://github.com/TEHIK-EE/tedi-design-system/commit/f9977e9ebe4a569013710f5b87b710b1bc3c53bc))
- **modal:** remove unused container sizes and add missing sizing for tedi-modal [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([dcc65c9](https://github.com/TEHIK-EE/tedi-design-system/commit/dcc65c9817c1c96660a0a13298e5fd1e0cf81b82))
- **modal:** rename tedi-modal-small to tedi-modal--padding-small to better describe it [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([5bc51cb](https://github.com/TEHIK-EE/tedi-design-system/commit/5bc51cb9509b0957971ce6ef68cc0a1d27675f33))
- **modal:** use lesser version of breakpoints as modal lacks all sizings [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([f1fafec](https://github.com/TEHIK-EE/tedi-design-system/commit/f1fafec3daaa3ff9d9880973a80cb8d9730dbed9))
- **modal:** use same type for DialogData maxWidth [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([3758e05](https://github.com/TEHIK-EE/tedi-design-system/commit/3758e05a496c58341e85d457df21db5199dfec9e))
- **rc:** fix community search, multiselect, tag [#845](https://github.com/TEHIK-EE/tedi-design-system/issues/845) ([eb32822](https://github.com/TEHIK-EE/tedi-design-system/commit/eb328229ae8b18254a484e94870dde1214a29bab))
- **tag:** Adding missing exports for community tag folder [#837](https://github.com/TEHIK-EE/tedi-design-system/issues/837) ([#874](https://github.com/TEHIK-EE/tedi-design-system/issues/874)) ([087ee1f](https://github.com/TEHIK-EE/tedi-design-system/commit/087ee1fad764eceea5bb8c749569b591cbf6d4e3))

### Features

- **alert:** TEDI-Ready component [#820](https://github.com/TEHIK-EE/tedi-design-system/issues/820) ([#831](https://github.com/TEHIK-EE/tedi-design-system/issues/831)) ([454bf75](https://github.com/TEHIK-EE/tedi-design-system/commit/454bf75b3c0df590beab49a0b8f59eeafac98ef0))
- **closing-button:** TEDI-Ready comopnent [#836](https://github.com/TEHIK-EE/tedi-design-system/issues/836) ([#839](https://github.com/TEHIK-EE/tedi-design-system/issues/839)) ([3125b09](https://github.com/TEHIK-EE/tedi-design-system/commit/3125b0981142477a49ff61fb147d9b96c91a0c08))
- **community-form-multiselect:** add multiselect capabilities to community select [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([5b8905c](https://github.com/TEHIK-EE/tedi-design-system/commit/5b8905c03fa7017aa1ea68f0dd7f5e82b5a0f78d))
- **community-form-multiselect:** Add tag closing button focus [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([a696365](https://github.com/TEHIK-EE/tedi-design-system/commit/a696365fe33166e317a308bd8333b7649d9d4de2))
- **community-form-multiselect:** Added input comments and function return types [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([d831c5c](https://github.com/TEHIK-EE/tedi-design-system/commit/d831c5c7d203c0648f00a9d40f67ee2433ae9198))
- **community-form-multiselect:** Cleaning code [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([e03e169](https://github.com/TEHIK-EE/tedi-design-system/commit/e03e16929b084a163ad7d02ce98cc751e1f487db))
- **community-form-multiselect:** make cdkMenu keep itself open when multiselect option clicked [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([febad25](https://github.com/TEHIK-EE/tedi-design-system/commit/febad25742e41bf719896a87425101821ecf4029))
- **community-form-multiselect:** make multiselect arg work in story [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([34ddc6b](https://github.com/TEHIK-EE/tedi-design-system/commit/34ddc6baea961e037bd022f10606bb7c61a8dacc))
- **community-form-multiselect:** Multiselect with grouped options [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([947ac5f](https://github.com/TEHIK-EE/tedi-design-system/commit/947ac5fa0ea40c607e5206318f7f80f14a3c687d))
- **community-form-multiselect:** Tags in single row [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([3fabf19](https://github.com/TEHIK-EE/tedi-design-system/commit/3fabf1958de0ac090303556e216a436f30a6466a))
- **community-form-multiselect:** Use tedi-checkbox for checkbox visuals [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([fbbfdff](https://github.com/TEHIK-EE/tedi-design-system/commit/fbbfdff67bfd0c43341bac479ac46c1869c99fcc))
- **community-form-search:** Little cleanup [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([c05270e](https://github.com/TEHIK-EE/tedi-design-system/commit/c05270e8ba731c7e6d83b4fd19f76dcaf0720f74))
- **community-multiselect:** Add "select all" option for multiselect [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([d29b70b](https://github.com/TEHIK-EE/tedi-design-system/commit/d29b70b3f615355f7d872306497dc6f0f3ce48c5))
- **community-multiselect:** Add label + feedbackText for single select [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([34e61cc](https://github.com/TEHIK-EE/tedi-design-system/commit/34e61ccc0f1416b6b8bbb734aa9c1a483cf94e80))
- **community-multiselect:** Add label and feedbacktext to multiselect [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([d8b0df0](https://github.com/TEHIK-EE/tedi-design-system/commit/d8b0df0abaf00c1e550371258b8006d5c4df544f))
- **community-multiselect:** Add missing aria [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([1f198d2](https://github.com/TEHIK-EE/tedi-design-system/commit/1f198d215639ace7bd283e5e3def841f9bb933e1))
- **community-multiselect:** Add translations with tediTranslate [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([ffcfb59](https://github.com/TEHIK-EE/tedi-design-system/commit/ffcfb592d9a3face22f51b940ee77076cf56e4f5))
- **community-multiselect:** Change multiselect trigger back to button [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([cab78c2](https://github.com/TEHIK-EE/tedi-design-system/commit/cab78c2fb7d46b5ec5d6ad2df758f86ec8b102fc))
- **community-multiselect:** Fix tag component import in multiselect [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([71d923c](https://github.com/TEHIK-EE/tedi-design-system/commit/71d923c0beed20e0daca00a4f274bf733f7fc957))
- **community-multiselect:** Remove type="reset" from tag remove button [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([9bb2e14](https://github.com/TEHIK-EE/tedi-design-system/commit/9bb2e14bfd0e27b6015059ffed9a6d222ed47eb3))
- **community-multiselect:** separate multi and single select [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([63b77e3](https://github.com/TEHIK-EE/tedi-design-system/commit/63b77e3d1609f8410c3435a74fdfb1e2dcbdd6d9))
- **community-multiselect:** Singlerow/multirow input [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([3654f6b](https://github.com/TEHIK-EE/tedi-design-system/commit/3654f6b783509b76a905783027c2d13c1d5d46db))
- **community-multiselect:** Update unselect button to use signal.update() [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([367ba08](https://github.com/TEHIK-EE/tedi-design-system/commit/367ba08fccc4eb22fcab0bb74650f944eedfdb65))
- **community-multiselect:** Use signal.update() instead of signal.set() in select function [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([7f8ee47](https://github.com/TEHIK-EE/tedi-design-system/commit/7f8ee47ceea28a339757eadd17fd161ad5b9d3aa))
- **footer:** TEDI-Ready component [#857](https://github.com/TEHIK-EE/tedi-design-system/issues/857) ([#870](https://github.com/TEHIK-EE/tedi-design-system/issues/870)) ([1eb1a1c](https://github.com/TEHIK-EE/tedi-design-system/commit/1eb1a1c11c3c17c9a9528ecd1a5064fda332208c)), closes [#866](https://github.com/TEHIK-EE/tedi-design-system/issues/866) [#866](https://github.com/TEHIK-EE/tedi-design-system/issues/866) [#866](https://github.com/TEHIK-EE/tedi-design-system/issues/866)
- **modal:** add basic styling [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([05a6991](https://github.com/TEHIK-EE/tedi-design-system/commit/05a69919b27dd010b2ab8369849be8dc59afaafd))
- **modal:** add closeButton arg to header & slightly change documentation [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([df01126](https://github.com/TEHIK-EE/tedi-design-system/commit/df01126d60a4866b99b464dae6b2568cbf480052))
- **modal:** add styling to sub-components [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([9dc0d74](https://github.com/TEHIK-EE/tedi-design-system/commit/9dc0d74fc6c0982f52c0698c2f71964cfa01a6b5))
- **modal:** address reviews by [@pesarv](https://github.com/pesarv) & add index file to modal [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([55d4f84](https://github.com/TEHIK-EE/tedi-design-system/commit/55d4f8418dada5e9cce386b09ea15e9d090ac869))
- **modal:** address second round of reviews by [@pesarv](https://github.com/pesarv) [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([e6c9d8d](https://github.com/TEHIK-EE/tedi-design-system/commit/e6c9d8da4ffe9fac7b510e69d81bbcac83f36479))
- **modal:** attempt max-width implementation for modal sizing [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([f101975](https://github.com/TEHIK-EE/tedi-design-system/commit/f1019759918a4d40919bf0e6788ef7ac28f2827c))
- **modal:** fix errors with removed prop inputs [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([82cd286](https://github.com/TEHIK-EE/tedi-design-system/commit/82cd286f5af7210e341a158475b5b30aaa5b0007))
- **modal:** fix import issues arising from update [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([6e8cc37](https://github.com/TEHIK-EE/tedi-design-system/commit/6e8cc3788cca42ec33d0fddd76ac9f6325bbb789))
- **modal:** fix issues with modal min-width setting [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([5524748](https://github.com/TEHIK-EE/tedi-design-system/commit/552474821d5220169eff8eedf31fac352036be3e))
- **modal:** fix missed changes to now-removed enums [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([ebdb515](https://github.com/TEHIK-EE/tedi-design-system/commit/ebdb515d9da730c5eae8d07c7d9e923a23663f88))
- **modal:** fix select styles override & add support for dialog getting data from DialogData [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([567d58f](https://github.com/TEHIK-EE/tedi-design-system/commit/567d58feca5eed674c1272ef72996225ed985ea9))
- **modal:** further styling for sub-components to differentiate [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([101aa62](https://github.com/TEHIK-EE/tedi-design-system/commit/101aa6266581641808b34038225881dfdbf3c98a))
- **modal:** implement modal appearance to near-completion [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([9836bc8](https://github.com/TEHIK-EE/tedi-design-system/commit/9836bc896ff34339c80ed5d513694121851effc2))
- **modal:** implement the separate modal components [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([014be93](https://github.com/TEHIK-EE/tedi-design-system/commit/014be9325ec8f665962319080749e5d98be593a5))
- **modal:** improve custom button props and expand on storybook [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([b70f695](https://github.com/TEHIK-EE/tedi-design-system/commit/b70f695fa1c85537059df439b7cb0c6f2229d96e))
- **modal:** improve modularity and storybook [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([f219d74](https://github.com/TEHIK-EE/tedi-design-system/commit/f219d7465f42794426a9ac16e0fa12e10cb8e6c3))
- **modal:** initial implementation of modal[#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([9250820](https://github.com/TEHIK-EE/tedi-design-system/commit/92508207f8125ddf0f0c614fa3bed923d088b9de))
- **modal:** remove input group changes [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([0b38d9c](https://github.com/TEHIK-EE/tedi-design-system/commit/0b38d9c955ba4b199e6da283aefb3c886816d6c2))
- **modal:** remove mixins for now [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([0b20faf](https://github.com/TEHIK-EE/tedi-design-system/commit/0b20faf20ff0232b162791cc4857ca0e5eb241f8))
- **modal:** replace usages of ngIf and ngFor with [@for](https://github.com/for) and [@if](https://github.com/if) syntax [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([241049c](https://github.com/TEHIK-EE/tedi-design-system/commit/241049c2ae26545da771676c6632b89be187b0f5))
- **modal:** use fixed width for outer container [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([bd3c41e](https://github.com/TEHIK-EE/tedi-design-system/commit/bd3c41e6ef9a66acc9ef6e12c2d5777a78f2c1e8))
- **modal:** use non-encapsulated styles to implement non-fixed width sizing [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([b909ddf](https://github.com/TEHIK-EE/tedi-design-system/commit/b909ddfeab4b6aac00531132ae28f3294627f004))
- **modal:** use tedi-text modifiers prop instead of class [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([5f5b350](https://github.com/TEHIK-EE/tedi-design-system/commit/5f5b35040ce2ac5ccfda240aa376447552a1b1b9))
- **packages:** Update angular packages to latest v19 version [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849) ([#852](https://github.com/TEHIK-EE/tedi-design-system/issues/852)) ([ddfb547](https://github.com/TEHIK-EE/tedi-design-system/commit/ddfb5470bd380c7eb441ee0d3bb181f7a5f515f7)), closes [#836](https://github.com/TEHIK-EE/tedi-design-system/issues/836)
- **status-badge:** add documentation [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([fa6fcb5](https://github.com/TEHIK-EE/tedi-design-system/commit/fa6fcb5cc37be3a1afa38d645b0fbdc443b89e93))
- **status-badge:** change multiselect tag import as it was moved [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([c6ce4e7](https://github.com/TEHIK-EE/tedi-design-system/commit/c6ce4e7190eb42e64490bb7b6f809d8470d3f078))
- **status-badge:** change styles to use private vars instead of setting properties [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([9258dda](https://github.com/TEHIK-EE/tedi-design-system/commit/9258dda5d37ce08e43e56ed14406766b8413c252))
- **status-badge:** convert status-badge into a directive [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([09f55df](https://github.com/TEHIK-EE/tedi-design-system/commit/09f55dfaa1020d680d9f38cf2b098e95a6f1ee20))
- **status-badge:** create status badge component [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([6c74bfa](https://github.com/TEHIK-EE/tedi-design-system/commit/6c74bfad9013f1408fe8aa046b25137511433e7f))
- **status-badge:** finish up missing story templates [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([c598327](https://github.com/TEHIK-EE/tedi-design-system/commit/c59832769710cf275df0a03451e4e07529c91a50))
- **status-badge:** implement status badge component story [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([b1b7b10](https://github.com/TEHIK-EE/tedi-design-system/commit/b1b7b1050e283eb9d43674985d537851108f9660))
- **status-badge:** make mapBadgeColorToIconColor computed, move var override out of a if else [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([16aa236](https://github.com/TEHIK-EE/tedi-design-system/commit/16aa236c6287a4375819045280171ad00f6cebe0))
- **status-badge:** move tag component into tags folder [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([6c93e96](https://github.com/TEHIK-EE/tedi-design-system/commit/6c93e96083c0314089ae10a23abfdbfb140ecc15))
- **status-badge:** properly fix alignment and add TemplateStatusGrid story variant [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([9202918](https://github.com/TEHIK-EE/tedi-design-system/commit/9202918c6bd0072e02a2775a8167b68bfb1eab3c))
- **status-badge:** remove console log from status badge [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([c996e63](https://github.com/TEHIK-EE/tedi-design-system/commit/c996e63fe4055e73e68afcab52a1ddf74bb39246))
- **status-badge:** slightly change note of copied over variables & add one for component file [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([542f907](https://github.com/TEHIK-EE/tedi-design-system/commit/542f907836ddf501fa57875170d2ae01da8121d6))

# [@tehik-ee/tedi-angular-v2.1.0-rc.8](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.1.0-rc.7...angular-2.1.0-rc.8) (2025-06-26)

### Bug Fixes

- **modal:** limit Modal maxWidth typing to valid breakpoints [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([184be45](https://github.com/TEHIK-EE/tedi-design-system/commit/184be452cda06640cd417b0114a259df5c06ac1a))
- **modal:** remove of untagged template literals for compatibility [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([f9977e9](https://github.com/TEHIK-EE/tedi-design-system/commit/f9977e9ebe4a569013710f5b87b710b1bc3c53bc))
- **modal:** remove unused container sizes and add missing sizing for tedi-modal [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([dcc65c9](https://github.com/TEHIK-EE/tedi-design-system/commit/dcc65c9817c1c96660a0a13298e5fd1e0cf81b82))
- **modal:** rename tedi-modal-small to tedi-modal--padding-small to better describe it [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([5bc51cb](https://github.com/TEHIK-EE/tedi-design-system/commit/5bc51cb9509b0957971ce6ef68cc0a1d27675f33))
- **modal:** use lesser version of breakpoints as modal lacks all sizings [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([f1fafec](https://github.com/TEHIK-EE/tedi-design-system/commit/f1fafec3daaa3ff9d9880973a80cb8d9730dbed9))
- **modal:** use same type for DialogData maxWidth [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([3758e05](https://github.com/TEHIK-EE/tedi-design-system/commit/3758e05a496c58341e85d457df21db5199dfec9e))

# [@tehik-ee/tedi-angular-v2.1.0-rc.7](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.1.0-rc.6...angular-2.1.0-rc.7) (2025-06-26)

### Features

- **footer:** TEDI-Ready component [#857](https://github.com/TEHIK-EE/tedi-design-system/issues/857) ([#870](https://github.com/TEHIK-EE/tedi-design-system/issues/870)) ([1eb1a1c](https://github.com/TEHIK-EE/tedi-design-system/commit/1eb1a1c11c3c17c9a9528ecd1a5064fda332208c)), closes [#866](https://github.com/TEHIK-EE/tedi-design-system/issues/866) [#866](https://github.com/TEHIK-EE/tedi-design-system/issues/866) [#866](https://github.com/TEHIK-EE/tedi-design-system/issues/866)

# [@tehik-ee/tedi-angular-v2.1.0-rc.6](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.1.0-rc.5...angular-2.1.0-rc.6) (2025-06-20)

### Bug Fixes

- **inputgroup:** Style fixes [#747](https://github.com/TEHIK-EE/tedi-design-system/issues/747) ([#882](https://github.com/TEHIK-EE/tedi-design-system/issues/882)) ([579d8d1](https://github.com/TEHIK-EE/tedi-design-system/commit/579d8d12361352569437d7f065d97b4fcd08883f))

# [@tehik-ee/tedi-angular-v2.1.0-rc.5](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.1.0-rc.4...angular-2.1.0-rc.5) (2025-06-20)

### Bug Fixes

- **collapse:** Collapse randomuuid not found bugfix [#866](https://github.com/TEHIK-EE/tedi-design-system/issues/866) ([#867](https://github.com/TEHIK-EE/tedi-design-system/issues/867)) ([9944620](https://github.com/TEHIK-EE/tedi-design-system/commit/99446203f25a16ee4583f4c006e07d0346b9348d))
- **tag:** Adding missing exports for community tag folder [#837](https://github.com/TEHIK-EE/tedi-design-system/issues/837) ([#874](https://github.com/TEHIK-EE/tedi-design-system/issues/874)) ([087ee1f](https://github.com/TEHIK-EE/tedi-design-system/commit/087ee1fad764eceea5bb8c749569b591cbf6d4e3))

### Features

- **alert:** TEDI-Ready component [#820](https://github.com/TEHIK-EE/tedi-design-system/issues/820) ([#831](https://github.com/TEHIK-EE/tedi-design-system/issues/831)) ([454bf75](https://github.com/TEHIK-EE/tedi-design-system/commit/454bf75b3c0df590beab49a0b8f59eeafac98ef0))
- **status-badge:** add documentation [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([fa6fcb5](https://github.com/TEHIK-EE/tedi-design-system/commit/fa6fcb5cc37be3a1afa38d645b0fbdc443b89e93))
- **status-badge:** change multiselect tag import as it was moved [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([c6ce4e7](https://github.com/TEHIK-EE/tedi-design-system/commit/c6ce4e7190eb42e64490bb7b6f809d8470d3f078))
- **status-badge:** change styles to use private vars instead of setting properties [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([9258dda](https://github.com/TEHIK-EE/tedi-design-system/commit/9258dda5d37ce08e43e56ed14406766b8413c252))
- **status-badge:** convert status-badge into a directive [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([09f55df](https://github.com/TEHIK-EE/tedi-design-system/commit/09f55dfaa1020d680d9f38cf2b098e95a6f1ee20))
- **status-badge:** create status badge component [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([6c74bfa](https://github.com/TEHIK-EE/tedi-design-system/commit/6c74bfad9013f1408fe8aa046b25137511433e7f))
- **status-badge:** finish up missing story templates [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([c598327](https://github.com/TEHIK-EE/tedi-design-system/commit/c59832769710cf275df0a03451e4e07529c91a50))
- **status-badge:** implement status badge component story [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([b1b7b10](https://github.com/TEHIK-EE/tedi-design-system/commit/b1b7b1050e283eb9d43674985d537851108f9660))
- **status-badge:** make mapBadgeColorToIconColor computed, move var override out of a if else [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([16aa236](https://github.com/TEHIK-EE/tedi-design-system/commit/16aa236c6287a4375819045280171ad00f6cebe0))
- **status-badge:** move tag component into tags folder [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([6c93e96](https://github.com/TEHIK-EE/tedi-design-system/commit/6c93e96083c0314089ae10a23abfdbfb140ecc15))
- **status-badge:** properly fix alignment and add TemplateStatusGrid story variant [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([9202918](https://github.com/TEHIK-EE/tedi-design-system/commit/9202918c6bd0072e02a2775a8167b68bfb1eab3c))
- **status-badge:** remove console log from status badge [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([c996e63](https://github.com/TEHIK-EE/tedi-design-system/commit/c996e63fe4055e73e68afcab52a1ddf74bb39246))
- **status-badge:** slightly change note of copied over variables & add one for component file [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([542f907](https://github.com/TEHIK-EE/tedi-design-system/commit/542f907836ddf501fa57875170d2ae01da8121d6))

# [@tehik-ee/tedi-angular-v3.0.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.1.0-rc.4...angular-3.0.0-rc.1) (2025-06-19)

### Bug Fixes

- **collapse:** Collapse randomuuid not found bugfix [#866](https://github.com/TEHIK-EE/tedi-design-system/issues/866) ([#867](https://github.com/TEHIK-EE/tedi-design-system/issues/867)) ([752d8c4](https://github.com/TEHIK-EE/tedi-design-system/commit/752d8c4ade0875cd94b397ad9b01fbb14d127c35))
- **tag:** Adding missing exports for community tag folder [#837](https://github.com/TEHIK-EE/tedi-design-system/issues/837) ([#874](https://github.com/TEHIK-EE/tedi-design-system/issues/874)) ([3d9f80d](https://github.com/TEHIK-EE/tedi-design-system/commit/3d9f80de638511e6834a9c7c6ba977c9545ccf12))

### Features

- **alert:** TEDI-Ready component [#820](https://github.com/TEHIK-EE/tedi-design-system/issues/820) ([#831](https://github.com/TEHIK-EE/tedi-design-system/issues/831)) ([e3fc051](https://github.com/TEHIK-EE/tedi-design-system/commit/e3fc051daa133703a500e21bfbc970b22bb864d9)), closes [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#833](https://github.com/TEHIK-EE/tedi-design-system/issues/833) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#692](https://github.com/TEHIK-EE/tedi-design-system/issues/692) [#834](https://github.com/TEHIK-EE/tedi-design-system/issues/834) [#692](https://github.com/TEHIK-EE/tedi-design-system/issues/692) [#692](https://github.com/TEHIK-EE/tedi-design-system/issues/692) [#692](https://github.com/TEHIK-EE/tedi-design-system/issues/692) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#833](https://github.com/TEHIK-EE/tedi-design-system/issues/833) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849) [#852](https://github.com/TEHIK-EE/tedi-design-system/issues/852) [#836](https://github.com/TEHIK-EE/tedi-design-system/issues/836) [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849) [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849) [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849) [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849) [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849)
- **status-badge:** add documentation [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([99ecd79](https://github.com/TEHIK-EE/tedi-design-system/commit/99ecd79ba5ecdf295bbadff849ebd520fc5fab38))
- **status-badge:** change multiselect tag import as it was moved [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([9e4621d](https://github.com/TEHIK-EE/tedi-design-system/commit/9e4621db7f162d5601d91244b2b03df409d2d151))
- **status-badge:** change styles to use private vars instead of setting properties [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([b59f5de](https://github.com/TEHIK-EE/tedi-design-system/commit/b59f5de3af366b49b4706a3d301ee73358a5fea7))
- **status-badge:** convert status-badge into a directive [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([0e3489a](https://github.com/TEHIK-EE/tedi-design-system/commit/0e3489a578a8767f839f4b5a239efca9e1485428))
- **status-badge:** create status badge component [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([24a65d9](https://github.com/TEHIK-EE/tedi-design-system/commit/24a65d97b389d7be4747e9b0e10c4964a63f5b88))
- **status-badge:** finish up missing story templates [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([2893d92](https://github.com/TEHIK-EE/tedi-design-system/commit/2893d920fff124a6c790cb04449149a025711990))
- **status-badge:** implement status badge component story [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([fc7a064](https://github.com/TEHIK-EE/tedi-design-system/commit/fc7a0647441dfc2e844c1b13d5eab3fd9bd847d2))
- **status-badge:** make mapBadgeColorToIconColor computed, move var override out of a if else [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([24afd59](https://github.com/TEHIK-EE/tedi-design-system/commit/24afd59a35d240c060bbe8d3f021522575bc1dc3))
- **status-badge:** move tag component into tags folder [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([8609d01](https://github.com/TEHIK-EE/tedi-design-system/commit/8609d0118dec250026dece50f0f10bcbe75e564d))
- **status-badge:** properly fix alignment and add TemplateStatusGrid story variant [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([5ce4680](https://github.com/TEHIK-EE/tedi-design-system/commit/5ce4680a8377bd64a9fe9820f5b17dc24dd1d25b))
- **status-badge:** remove console log from status badge [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([f2882df](https://github.com/TEHIK-EE/tedi-design-system/commit/f2882df825a0e4937a0405a5551d896eff9e9659))
- **status-badge:** slightly change note of copied over variables & add one for component file [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([67681fb](https://github.com/TEHIK-EE/tedi-design-system/commit/67681fb1fdf995075b78e51c62f05dfd2c8814c6))

### BREAKING CHANGES

- **alert:** remove angular community component
- **alert:** remove community info button
- **alert:** remove community feedback-text
- **alert:** remove community link
- **alert:** remove angular community component
- **alert:** remove community info button
- **alert:** remove community feedback-text
- **alert:** remove community link

# [@tehik-ee/tedi-angular-v3.0.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.1.0-rc.4...angular-3.0.0-rc.1) (2025-06-19)

### Bug Fixes

- **collapse:** Collapse randomuuid not found bugfix [#866](https://github.com/TEHIK-EE/tedi-design-system/issues/866) ([#867](https://github.com/TEHIK-EE/tedi-design-system/issues/867)) ([752d8c4](https://github.com/TEHIK-EE/tedi-design-system/commit/752d8c4ade0875cd94b397ad9b01fbb14d127c35))
- **tag:** Adding missing exports for community tag folder [#837](https://github.com/TEHIK-EE/tedi-design-system/issues/837) ([#874](https://github.com/TEHIK-EE/tedi-design-system/issues/874)) ([3d9f80d](https://github.com/TEHIK-EE/tedi-design-system/commit/3d9f80de638511e6834a9c7c6ba977c9545ccf12))

### Features

- **alert:** TEDI-Ready component [#820](https://github.com/TEHIK-EE/tedi-design-system/issues/820) ([#831](https://github.com/TEHIK-EE/tedi-design-system/issues/831)) ([e3fc051](https://github.com/TEHIK-EE/tedi-design-system/commit/e3fc051daa133703a500e21bfbc970b22bb864d9)), closes [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#833](https://github.com/TEHIK-EE/tedi-design-system/issues/833) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#692](https://github.com/TEHIK-EE/tedi-design-system/issues/692) [#834](https://github.com/TEHIK-EE/tedi-design-system/issues/834) [#692](https://github.com/TEHIK-EE/tedi-design-system/issues/692) [#692](https://github.com/TEHIK-EE/tedi-design-system/issues/692) [#692](https://github.com/TEHIK-EE/tedi-design-system/issues/692) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#833](https://github.com/TEHIK-EE/tedi-design-system/issues/833) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849) [#852](https://github.com/TEHIK-EE/tedi-design-system/issues/852) [#836](https://github.com/TEHIK-EE/tedi-design-system/issues/836) [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849) [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849) [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849) [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849) [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849)
- **status-badge:** add documentation [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([99ecd79](https://github.com/TEHIK-EE/tedi-design-system/commit/99ecd79ba5ecdf295bbadff849ebd520fc5fab38))
- **status-badge:** change multiselect tag import as it was moved [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([9e4621d](https://github.com/TEHIK-EE/tedi-design-system/commit/9e4621db7f162d5601d91244b2b03df409d2d151))
- **status-badge:** change styles to use private vars instead of setting properties [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([b59f5de](https://github.com/TEHIK-EE/tedi-design-system/commit/b59f5de3af366b49b4706a3d301ee73358a5fea7))
- **status-badge:** convert status-badge into a directive [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([0e3489a](https://github.com/TEHIK-EE/tedi-design-system/commit/0e3489a578a8767f839f4b5a239efca9e1485428))
- **status-badge:** create status badge component [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([24a65d9](https://github.com/TEHIK-EE/tedi-design-system/commit/24a65d97b389d7be4747e9b0e10c4964a63f5b88))
- **status-badge:** finish up missing story templates [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([2893d92](https://github.com/TEHIK-EE/tedi-design-system/commit/2893d920fff124a6c790cb04449149a025711990))
- **status-badge:** implement status badge component story [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([fc7a064](https://github.com/TEHIK-EE/tedi-design-system/commit/fc7a0647441dfc2e844c1b13d5eab3fd9bd847d2))
- **status-badge:** make mapBadgeColorToIconColor computed, move var override out of a if else [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([24afd59](https://github.com/TEHIK-EE/tedi-design-system/commit/24afd59a35d240c060bbe8d3f021522575bc1dc3))
- **status-badge:** move tag component into tags folder [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([8609d01](https://github.com/TEHIK-EE/tedi-design-system/commit/8609d0118dec250026dece50f0f10bcbe75e564d))
- **status-badge:** properly fix alignment and add TemplateStatusGrid story variant [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([5ce4680](https://github.com/TEHIK-EE/tedi-design-system/commit/5ce4680a8377bd64a9fe9820f5b17dc24dd1d25b))
- **status-badge:** remove console log from status badge [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([f2882df](https://github.com/TEHIK-EE/tedi-design-system/commit/f2882df825a0e4937a0405a5551d896eff9e9659))
- **status-badge:** slightly change note of copied over variables & add one for component file [#814](https://github.com/TEHIK-EE/tedi-design-system/issues/814) ([67681fb](https://github.com/TEHIK-EE/tedi-design-system/commit/67681fb1fdf995075b78e51c62f05dfd2c8814c6))

### BREAKING CHANGES

- **alert:** remove angular community component
- **alert:** remove community info button
- **alert:** remove community feedback-text
- **alert:** remove community link
- **alert:** remove angular community component
- **alert:** remove community info button
- **alert:** remove community feedback-text
- **alert:** remove community link

# [@tehik-ee/tedi-angular-v2.1.0-rc.4](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.1.0-rc.3...angular-2.1.0-rc.4) (2025-06-11)

### Bug Fixes

- **modal:** fix community modal [#837](https://github.com/TEHIK-EE/tedi-design-system/issues/837) ([13b5556](https://github.com/TEHIK-EE/tedi-design-system/commit/13b5556374c3ed179034d17848f71fd819603c86))

### Features

- **modal:** add basic styling [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([05a6991](https://github.com/TEHIK-EE/tedi-design-system/commit/05a69919b27dd010b2ab8369849be8dc59afaafd))
- **modal:** add closeButton arg to header & slightly change documentation [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([df01126](https://github.com/TEHIK-EE/tedi-design-system/commit/df01126d60a4866b99b464dae6b2568cbf480052))
- **modal:** add styling to sub-components [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([9dc0d74](https://github.com/TEHIK-EE/tedi-design-system/commit/9dc0d74fc6c0982f52c0698c2f71964cfa01a6b5))
- **modal:** address reviews by [@pesarv](https://github.com/pesarv) & add index file to modal [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([55d4f84](https://github.com/TEHIK-EE/tedi-design-system/commit/55d4f8418dada5e9cce386b09ea15e9d090ac869))
- **modal:** address second round of reviews by [@pesarv](https://github.com/pesarv) [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([e6c9d8d](https://github.com/TEHIK-EE/tedi-design-system/commit/e6c9d8da4ffe9fac7b510e69d81bbcac83f36479))
- **modal:** attempt max-width implementation for modal sizing [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([f101975](https://github.com/TEHIK-EE/tedi-design-system/commit/f1019759918a4d40919bf0e6788ef7ac28f2827c))
- **modal:** fix errors with removed prop inputs [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([82cd286](https://github.com/TEHIK-EE/tedi-design-system/commit/82cd286f5af7210e341a158475b5b30aaa5b0007))
- **modal:** fix import issues arising from update [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([6e8cc37](https://github.com/TEHIK-EE/tedi-design-system/commit/6e8cc3788cca42ec33d0fddd76ac9f6325bbb789))
- **modal:** fix issues with modal min-width setting [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([5524748](https://github.com/TEHIK-EE/tedi-design-system/commit/552474821d5220169eff8eedf31fac352036be3e))
- **modal:** fix missed changes to now-removed enums [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([ebdb515](https://github.com/TEHIK-EE/tedi-design-system/commit/ebdb515d9da730c5eae8d07c7d9e923a23663f88))
- **modal:** fix select styles override & add support for dialog getting data from DialogData [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([567d58f](https://github.com/TEHIK-EE/tedi-design-system/commit/567d58feca5eed674c1272ef72996225ed985ea9))
- **modal:** further styling for sub-components to differentiate [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([101aa62](https://github.com/TEHIK-EE/tedi-design-system/commit/101aa6266581641808b34038225881dfdbf3c98a))
- **modal:** implement modal appearance to near-completion [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([9836bc8](https://github.com/TEHIK-EE/tedi-design-system/commit/9836bc896ff34339c80ed5d513694121851effc2))
- **modal:** implement the separate modal components [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([014be93](https://github.com/TEHIK-EE/tedi-design-system/commit/014be9325ec8f665962319080749e5d98be593a5))
- **modal:** improve custom button props and expand on storybook [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([b70f695](https://github.com/TEHIK-EE/tedi-design-system/commit/b70f695fa1c85537059df439b7cb0c6f2229d96e))
- **modal:** improve modularity and storybook [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([f219d74](https://github.com/TEHIK-EE/tedi-design-system/commit/f219d7465f42794426a9ac16e0fa12e10cb8e6c3))
- **modal:** initial implementation of modal[#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([9250820](https://github.com/TEHIK-EE/tedi-design-system/commit/92508207f8125ddf0f0c614fa3bed923d088b9de))
- **modal:** remove input group changes [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([0b38d9c](https://github.com/TEHIK-EE/tedi-design-system/commit/0b38d9c955ba4b199e6da283aefb3c886816d6c2))
- **modal:** remove mixins for now [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([0b20faf](https://github.com/TEHIK-EE/tedi-design-system/commit/0b20faf20ff0232b162791cc4857ca0e5eb241f8))
- **modal:** replace usages of ngIf and ngFor with [@for](https://github.com/for) and [@if](https://github.com/if) syntax [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([241049c](https://github.com/TEHIK-EE/tedi-design-system/commit/241049c2ae26545da771676c6632b89be187b0f5))
- **modal:** use fixed width for outer container [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([bd3c41e](https://github.com/TEHIK-EE/tedi-design-system/commit/bd3c41e6ef9a66acc9ef6e12c2d5777a78f2c1e8))
- **modal:** use non-encapsulated styles to implement non-fixed width sizing [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([b909ddf](https://github.com/TEHIK-EE/tedi-design-system/commit/b909ddfeab4b6aac00531132ae28f3294627f004))
- **modal:** use tedi-text modifiers prop instead of class [#776](https://github.com/TEHIK-EE/tedi-design-system/issues/776) ([5f5b350](https://github.com/TEHIK-EE/tedi-design-system/commit/5f5b35040ce2ac5ccfda240aa376447552a1b1b9))

# [@tehik-ee/tedi-angular-v2.1.0-rc.3](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.1.0-rc.2...angular-2.1.0-rc.3) (2025-06-09)

### Bug Fixes

- **rc:** fix community search, multiselect, tag [#845](https://github.com/TEHIK-EE/tedi-design-system/issues/845) ([eb32822](https://github.com/TEHIK-EE/tedi-design-system/commit/eb328229ae8b18254a484e94870dde1214a29bab))

### Features

- **community-form-multiselect:** add multiselect capabilities to community select [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([5b8905c](https://github.com/TEHIK-EE/tedi-design-system/commit/5b8905c03fa7017aa1ea68f0dd7f5e82b5a0f78d))
- **community-form-multiselect:** Add tag closing button focus [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([a696365](https://github.com/TEHIK-EE/tedi-design-system/commit/a696365fe33166e317a308bd8333b7649d9d4de2))
- **community-form-multiselect:** Added input comments and function return types [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([d831c5c](https://github.com/TEHIK-EE/tedi-design-system/commit/d831c5c7d203c0648f00a9d40f67ee2433ae9198))
- **community-form-multiselect:** Cleaning code [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([e03e169](https://github.com/TEHIK-EE/tedi-design-system/commit/e03e16929b084a163ad7d02ce98cc751e1f487db))
- **community-form-multiselect:** make cdkMenu keep itself open when multiselect option clicked [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([febad25](https://github.com/TEHIK-EE/tedi-design-system/commit/febad25742e41bf719896a87425101821ecf4029))
- **community-form-multiselect:** make multiselect arg work in story [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([34ddc6b](https://github.com/TEHIK-EE/tedi-design-system/commit/34ddc6baea961e037bd022f10606bb7c61a8dacc))
- **community-form-multiselect:** Multiselect with grouped options [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([947ac5f](https://github.com/TEHIK-EE/tedi-design-system/commit/947ac5fa0ea40c607e5206318f7f80f14a3c687d))
- **community-form-multiselect:** Tags in single row [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([3fabf19](https://github.com/TEHIK-EE/tedi-design-system/commit/3fabf1958de0ac090303556e216a436f30a6466a))
- **community-form-multiselect:** Use tedi-checkbox for checkbox visuals [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([fbbfdff](https://github.com/TEHIK-EE/tedi-design-system/commit/fbbfdff67bfd0c43341bac479ac46c1869c99fcc))
- **community-form-search:** Little cleanup [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([c05270e](https://github.com/TEHIK-EE/tedi-design-system/commit/c05270e8ba731c7e6d83b4fd19f76dcaf0720f74))
- **community-multiselect:** Add "select all" option for multiselect [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([d29b70b](https://github.com/TEHIK-EE/tedi-design-system/commit/d29b70b3f615355f7d872306497dc6f0f3ce48c5))
- **community-multiselect:** Add label + feedbackText for single select [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([34e61cc](https://github.com/TEHIK-EE/tedi-design-system/commit/34e61ccc0f1416b6b8bbb734aa9c1a483cf94e80))
- **community-multiselect:** Add label and feedbacktext to multiselect [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([d8b0df0](https://github.com/TEHIK-EE/tedi-design-system/commit/d8b0df0abaf00c1e550371258b8006d5c4df544f))
- **community-multiselect:** Add missing aria [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([1f198d2](https://github.com/TEHIK-EE/tedi-design-system/commit/1f198d215639ace7bd283e5e3def841f9bb933e1))
- **community-multiselect:** Add translations with tediTranslate [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([ffcfb59](https://github.com/TEHIK-EE/tedi-design-system/commit/ffcfb592d9a3face22f51b940ee77076cf56e4f5))
- **community-multiselect:** Change multiselect trigger back to button [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([cab78c2](https://github.com/TEHIK-EE/tedi-design-system/commit/cab78c2fb7d46b5ec5d6ad2df758f86ec8b102fc))
- **community-multiselect:** Fix tag component import in multiselect [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([71d923c](https://github.com/TEHIK-EE/tedi-design-system/commit/71d923c0beed20e0daca00a4f274bf733f7fc957))
- **community-multiselect:** Remove type="reset" from tag remove button [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([9bb2e14](https://github.com/TEHIK-EE/tedi-design-system/commit/9bb2e14bfd0e27b6015059ffed9a6d222ed47eb3))
- **community-multiselect:** separate multi and single select [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([63b77e3](https://github.com/TEHIK-EE/tedi-design-system/commit/63b77e3d1609f8410c3435a74fdfb1e2dcbdd6d9))
- **community-multiselect:** Singlerow/multirow input [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([3654f6b](https://github.com/TEHIK-EE/tedi-design-system/commit/3654f6b783509b76a905783027c2d13c1d5d46db))
- **community-multiselect:** Update unselect button to use signal.update() [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([367ba08](https://github.com/TEHIK-EE/tedi-design-system/commit/367ba08fccc4eb22fcab0bb74650f944eedfdb65))
- **community-multiselect:** Use signal.update() instead of signal.set() in select function [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([7f8ee47](https://github.com/TEHIK-EE/tedi-design-system/commit/7f8ee47ceea28a339757eadd17fd161ad5b9d3aa))

# [@tehik-ee/tedi-angular-v2.1.0-rc.2](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.1.0-rc.1...angular-2.1.0-rc.2) (2025-06-05)

### Features

- **packages:** Update angular packages to latest v19 version [#849](https://github.com/TEHIK-EE/tedi-design-system/issues/849) ([#852](https://github.com/TEHIK-EE/tedi-design-system/issues/852)) ([ddfb547](https://github.com/TEHIK-EE/tedi-design-system/commit/ddfb5470bd380c7eb441ee0d3bb181f7a5f515f7)), closes [#836](https://github.com/TEHIK-EE/tedi-design-system/issues/836)

# [@tehik-ee/tedi-angular-v2.1.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.0.1...angular-2.1.0-rc.1) (2025-06-04)

### Features

- **closing-button:** TEDI-Ready comopnent [#836](https://github.com/TEHIK-EE/tedi-design-system/issues/836) ([#839](https://github.com/TEHIK-EE/tedi-design-system/issues/839)) ([3125b09](https://github.com/TEHIK-EE/tedi-design-system/commit/3125b0981142477a49ff61fb147d9b96c91a0c08))

# [@tehik-ee/tedi-angular-v2.0.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.0.0...angular-2.0.1) (2025-06-02)

### Bug Fixes

- **tooltip:** add missing exports [#847](https://github.com/TEHIK-EE/tedi-design-system/issues/847) ([#848](https://github.com/TEHIK-EE/tedi-design-system/issues/848)) ([395fe1e](https://github.com/TEHIK-EE/tedi-design-system/commit/395fe1eb8cfe1c4ed9b4ebcbbb6efee5ef64474e))

# [@tehik-ee/tedi-angular-v2.0.0](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0...angular-2.0.0) (2025-05-29)

### Bug Fixes

- **angular-community-components:** remove deprecated angular community components [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) ([#833](https://github.com/TEHIK-EE/tedi-design-system/issues/833)) ([aedd8d0](https://github.com/TEHIK-EE/tedi-design-system/commit/aedd8d07d9200f680048ff6c48724c9927f7f477))
- **build:** fix imports [#773](https://github.com/TEHIK-EE/tedi-design-system/issues/773) ([be085ad](https://github.com/TEHIK-EE/tedi-design-system/commit/be085ad601fa104897521764139680c54101e672))
- **button:** Button text rendering [#824](https://github.com/TEHIK-EE/tedi-design-system/issues/824) ([#825](https://github.com/TEHIK-EE/tedi-design-system/issues/825)) ([064752b](https://github.com/TEHIK-EE/tedi-design-system/commit/064752bf404508e8cea2e50d33f4d6e5efa9b113))
- **list:** list view padding issues fixed on on moblile phones [#738](https://github.com/TEHIK-EE/tedi-design-system/issues/738) ([#750](https://github.com/TEHIK-EE/tedi-design-system/issues/750)) ([21bd4b8](https://github.com/TEHIK-EE/tedi-design-system/commit/21bd4b8ee79e1effb4a6e3be94464dab517ed158))
- **rc release:** fix imports and index.ts barrel files [#756](https://github.com/TEHIK-EE/tedi-design-system/issues/756) ([7f2664d](https://github.com/TEHIK-EE/tedi-design-system/commit/7f2664d2152dcb8fdcc9764e04428c3b366226b9))
- **rc release:** fix tedi-ready index.ts barrel files [#756](https://github.com/TEHIK-EE/tedi-design-system/issues/756) ([e4f43b4](https://github.com/TEHIK-EE/tedi-design-system/commit/e4f43b41ea28814fd8f6bf79aa83d15616a31057))

### Features

- **alert:** Alert community component [#751](https://github.com/TEHIK-EE/tedi-design-system/issues/751) ([#771](https://github.com/TEHIK-EE/tedi-design-system/issues/771)) ([6e98717](https://github.com/TEHIK-EE/tedi-design-system/commit/6e987172fdcd9f9574f1ab2aaf0d4203ecba5c9e)), closes [#571](https://github.com/TEHIK-EE/tedi-design-system/issues/571) [#571](https://github.com/TEHIK-EE/tedi-design-system/issues/571) [#712](https://github.com/TEHIK-EE/tedi-design-system/issues/712) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640)
- **button:** TEDI-Ready Angular component [#768](https://github.com/TEHIK-EE/tedi-design-system/issues/768) ([#779](https://github.com/TEHIK-EE/tedi-design-system/issues/779)) ([8838198](https://github.com/TEHIK-EE/tedi-design-system/commit/88381981d5f7b42a6b74a94677f00da9b60d10f0)), closes [#756](https://github.com/TEHIK-EE/tedi-design-system/issues/756)
- **card:** Add missing variables [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([4547883](https://github.com/TEHIK-EE/tedi-design-system/commit/4547883e286178b89ae023d3c97b2d47b51c9b3a))
- **collapse:** angular community collapse component [#716](https://github.com/TEHIK-EE/tedi-design-system/issues/716) ([#726](https://github.com/TEHIK-EE/tedi-design-system/issues/726)) ([e4e65bb](https://github.com/TEHIK-EE/tedi-design-system/commit/e4e65bb8b4d9f411a9bd6a4cb21b27923c0cfc93))
- **collapse:** TEDI-Ready component [#777](https://github.com/TEHIK-EE/tedi-design-system/issues/777) ([#822](https://github.com/TEHIK-EE/tedi-design-system/issues/822)) ([9efe2d5](https://github.com/TEHIK-EE/tedi-design-system/commit/9efe2d50f79d115c9f53b1310ee0d891830fe686))
- **community-form-search:** Add controlValueAccessor methods [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([655a840](https://github.com/TEHIK-EE/tedi-design-system/commit/655a840233a9b0c90685da70542d7a96d1d773fa))
- **community-form-search:** Add disabled state + fix the button sizes [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([18e006b](https://github.com/TEHIK-EE/tedi-design-system/commit/18e006b6605e9f3dbe447056082ca142b688f4db))
- **community-form-search:** Add textfield ID [@input](https://github.com/input) for accessibility [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([b10c8d4](https://github.com/TEHIK-EE/tedi-design-system/commit/b10c8d44532f5e3ce936fd2a2e493294c1902b81))
- **community-form-search:** Added closing button + search btn func + backdrop btn func [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([caf0295](https://github.com/TEHIK-EE/tedi-design-system/commit/caf02955b8e91188c115aee8ce25af862eb794a6))
- **community-form-search:** Before focus trap stuff [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([c342b3b](https://github.com/TEHIK-EE/tedi-design-system/commit/c342b3be08c4a694e0d34ef076996839efcca2c0))
- **community-form-search:** Change functions in template after name change. [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([8efc922](https://github.com/TEHIK-EE/tedi-design-system/commit/8efc922dcc6b6d22c555fda512b7393afa7d5c32))
- **community-form-search:** Code review fixes [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([8fe7add](https://github.com/TEHIK-EE/tedi-design-system/commit/8fe7add05df102129c5d30655c248e60f56a9c8d))
- **community-form-search:** Fix last a11y issue. [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([5715f2d](https://github.com/TEHIK-EE/tedi-design-system/commit/5715f2df1d34b94d90db62e6db23b4641e519d17))
- **community-form-search:** Fix rendering of options with description [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([509f7f3](https://github.com/TEHIK-EE/tedi-design-system/commit/509f7f330a615c76f0bf45396028bb69bbf03cee))
- **community-form-search:** Fix stories [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([0c16a62](https://github.com/TEHIK-EE/tedi-design-system/commit/0c16a6298b4ce339db7784b335ecd96fc3a59847))
- **community-form-search:** Fixed footer + noResultText + separators [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([46abd9d](https://github.com/TEHIK-EE/tedi-design-system/commit/46abd9da012a2321c01a3f2556cf1e244838ada0))
- **community-form-search:** implement CVA disabled + cleanup [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([a2ff393](https://github.com/TEHIK-EE/tedi-design-system/commit/a2ff393e7981d6e25eb8449f116bca6f0f721444))
- **community-form-search:** Implementation with cdkMenu and hidden trigger [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([c2b3a09](https://github.com/TEHIK-EE/tedi-design-system/commit/c2b3a094cc1fe56775afa9705f75a803d413573d))
- **community-form-search:** Implementation with cdkMenu and hidden trigger [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([e227359](https://github.com/TEHIK-EE/tedi-design-system/commit/e22735972409860fd0aebf53ec97af4c6a4b94d3))
- **community-form-search:** More code review fixes [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([b254ec6](https://github.com/TEHIK-EE/tedi-design-system/commit/b254ec6a0dafcd3679171d9e21fbea39e23b9207))
- **community-form-search:** Remove uncommented code [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([7626a3b](https://github.com/TEHIK-EE/tedi-design-system/commit/7626a3bd0c6a630a138840ce886a09aa3e79a848))
- **community-form-search:** Removed extra classes from option [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([23a708d](https://github.com/TEHIK-EE/tedi-design-system/commit/23a708de73da23e06c795816c30729bfe8017a8b))
- **community-form-search:** Removed extra wrapper div over options [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([3953c86](https://github.com/TEHIK-EE/tedi-design-system/commit/3953c863187b426e098ab9062a7a6b2351acc9ad))
- **community-form-search:** Removed unneccessary input bindings [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([1d63a13](https://github.com/TEHIK-EE/tedi-design-system/commit/1d63a133ad22ae84f2327aa2ca5508d6e6ff2cbf))
- **community-form-search:** Rewrite using cdkoverlay to handle keyboard accessibility better [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([1f52c91](https://github.com/TEHIK-EE/tedi-design-system/commit/1f52c91f0c0f10b976c1008dfb294706008238f3))
- **community-form-search:** Search component poc [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([838824c](https://github.com/TEHIK-EE/tedi-design-system/commit/838824cfc49dbe4fb3ddd12d449a1063b78d82b3))
- **community-form-search:** Search component poc with cdkOverlay + cdkMenu [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([40d689b](https://github.com/TEHIK-EE/tedi-design-system/commit/40d689b3872a6bf97ce1d3b6c956fa558bc8d616))
- **community-form-search:** Search component poc with cdkOverlay + cdkMenu [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([b0424b0](https://github.com/TEHIK-EE/tedi-design-system/commit/b0424b00f2587dd19ef8c7b7926d42357e236b59))
- **community-form-search:** search/autocomplete poc [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([8e4c9cd](https://github.com/TEHIK-EE/tedi-design-system/commit/8e4c9cdeea2a5f2f09aba06b022181b76c4f8567))
- **community-form-search:** Update from RC and fix closing-button usage [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([2808691](https://github.com/TEHIK-EE/tedi-design-system/commit/2808691d8ca86178e408df7d01000a16786b5bc7))
- **community-tag:** Community tag component [#813](https://github.com/TEHIK-EE/tedi-design-system/issues/813) ([#818](https://github.com/TEHIK-EE/tedi-design-system/issues/818)) ([ba7e406](https://github.com/TEHIK-EE/tedi-design-system/commit/ba7e4062ae89005d2ee53b7739a1266b98e7b8f1))
- **feedback-text:** TEDI-Ready component [#783](https://github.com/TEHIK-EE/tedi-design-system/issues/783) ([#785](https://github.com/TEHIK-EE/tedi-design-system/issues/785)) ([1eb0d68](https://github.com/TEHIK-EE/tedi-design-system/commit/1eb0d68175df25952baf88e5a741c3eb99e48edc))
- **form-search:** Search component poc [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([3ee9ac0](https://github.com/TEHIK-EE/tedi-design-system/commit/3ee9ac0f68657235fc2257b2a33813d7d69c45fc))
- **form-select:** Add max height and scrollbar to select dropdown [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([#796](https://github.com/TEHIK-EE/tedi-design-system/issues/796)) ([f0c3d62](https://github.com/TEHIK-EE/tedi-design-system/commit/f0c3d6292545a41813f1abd4ec9ff97da1a87dd6))
- **form-textarea:** Add TEDI-Angular textarea component [#639](https://github.com/TEHIK-EE/tedi-design-system/issues/639) ([#725](https://github.com/TEHIK-EE/tedi-design-system/issues/725)) ([6fa4d01](https://github.com/TEHIK-EE/tedi-design-system/commit/6fa4d017bc58a22dfb560a016fb90b0a7ebbec6e))
- **info-button:** TEDI-Ready component [#769](https://github.com/TEHIK-EE/tedi-design-system/issues/769) ([#781](https://github.com/TEHIK-EE/tedi-design-system/issues/781)) ([820aef8](https://github.com/TEHIK-EE/tedi-design-system/commit/820aef8e52f13c5718ced2c8230a7da847987aee))
- **input-group:** add angular community component [#747](https://github.com/TEHIK-EE/tedi-design-system/issues/747) ([#797](https://github.com/TEHIK-EE/tedi-design-system/issues/797)) ([88e503e](https://github.com/TEHIK-EE/tedi-design-system/commit/88e503e5f94f041ef2f1af45ab14f553697cd0bd)), closes [#780](https://github.com/TEHIK-EE/tedi-design-system/issues/780)
- **label:** TEDI-Ready Angular component [#631](https://github.com/TEHIK-EE/tedi-design-system/issues/631) ([#812](https://github.com/TEHIK-EE/tedi-design-system/issues/812)) ([53dad25](https://github.com/TEHIK-EE/tedi-design-system/commit/53dad253a78b7ad034cd4852d110e89587a38600)), closes [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792)
- **link:** TEDI-Ready component [#756](https://github.com/TEHIK-EE/tedi-design-system/issues/756) ([#774](https://github.com/TEHIK-EE/tedi-design-system/issues/774)) ([b9487d3](https://github.com/TEHIK-EE/tedi-design-system/commit/b9487d3cbd2e78ef0d2be9963ff9114192572d45))
- **list:** Angular list items color input update ([#729](https://github.com/TEHIK-EE/tedi-design-system/issues/729)) ([aea1208](https://github.com/TEHIK-EE/tedi-design-system/commit/aea1208456f4b0aa4524a473cdaf6fa99e8d5860)), closes [#521](https://github.com/TEHIK-EE/tedi-design-system/issues/521) [#521](https://github.com/TEHIK-EE/tedi-design-system/issues/521) [#521](https://github.com/TEHIK-EE/tedi-design-system/issues/521) [#521](https://github.com/TEHIK-EE/tedi-design-system/issues/521) [#521](https://github.com/TEHIK-EE/tedi-design-system/issues/521) [#521](https://github.com/TEHIK-EE/tedi-design-system/issues/521)
- **number-field:** TEDI-Ready Angular component [#773](https://github.com/TEHIK-EE/tedi-design-system/issues/773) ([#823](https://github.com/TEHIK-EE/tedi-design-system/issues/823)) ([eba4192](https://github.com/TEHIK-EE/tedi-design-system/commit/eba41926923953c9a83bf1c9cc9fae60437d248c)), closes [#631](https://github.com/TEHIK-EE/tedi-design-system/issues/631) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#631](https://github.com/TEHIK-EE/tedi-design-system/issues/631) [#631](https://github.com/TEHIK-EE/tedi-design-system/issues/631) [#631](https://github.com/TEHIK-EE/tedi-design-system/issues/631) [#631](https://github.com/TEHIK-EE/tedi-design-system/issues/631)
- **radio:** community radio ([#710](https://github.com/TEHIK-EE/tedi-design-system/issues/710)) ([cdd81f3](https://github.com/TEHIK-EE/tedi-design-system/commit/cdd81f30afa8d5e9d41ca02b6db4f4d49e332745)), closes [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682)
- **scss:** responsive-style scss function uptade ([#749](https://github.com/TEHIK-EE/tedi-design-system/issues/749)) ([975ef75](https://github.com/TEHIK-EE/tedi-design-system/commit/975ef75c91ea99c5c740f5a92dd647007230092c)), closes [#748](https://github.com/TEHIK-EE/tedi-design-system/issues/748) [#748](https://github.com/TEHIK-EE/tedi-design-system/issues/748)
- **styles:** testing release [#000](https://github.com/TEHIK-EE/tedi-design-system/issues/000) ([20544fa](https://github.com/TEHIK-EE/tedi-design-system/commit/20544fad15a443ef970f299e56e9e9be6eb309ce))
- **text-group:** textgroup tedi ready component [#795](https://github.com/TEHIK-EE/tedi-design-system/issues/795) ([#817](https://github.com/TEHIK-EE/tedi-design-system/issues/817)) ([70ef84c](https://github.com/TEHIK-EE/tedi-design-system/commit/70ef84c25c08c2ddf5b30d3c7fb9b4db72a5868f))
- **toggle:** TEDI Angular community toggle component [#693](https://github.com/TEHIK-EE/tedi-design-system/issues/693) ([#737](https://github.com/TEHIK-EE/tedi-design-system/issues/737)) ([b328b95](https://github.com/TEHIK-EE/tedi-design-system/commit/b328b957d647322c706a973f6c57a7c7e0617550))
- **toggle:** TEDI-Ready Angular component [#692](https://github.com/TEHIK-EE/tedi-design-system/issues/692) ([#834](https://github.com/TEHIK-EE/tedi-design-system/issues/834)) ([e2d4a01](https://github.com/TEHIK-EE/tedi-design-system/commit/e2d4a01c24e941bbf2f089ca0a09bd0cd7ee6128))
- **tooltip:** Angular community tooltip [#669](https://github.com/TEHIK-EE/tedi-design-system/issues/669) ([#713](https://github.com/TEHIK-EE/tedi-design-system/issues/713)) ([3c80915](https://github.com/TEHIK-EE/tedi-design-system/commit/3c8091523c4c61cbba070595ccadd66defe9b301))
- **tooltip:** TEDI-Ready component [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) ([#810](https://github.com/TEHIK-EE/tedi-design-system/issues/810)) ([444581d](https://github.com/TEHIK-EE/tedi-design-system/commit/444581d346998ff8bfa4285b56dc8be81c8f7922))
- **translations:** add translation service [#575](https://github.com/TEHIK-EE/tedi-design-system/issues/575) ([#782](https://github.com/TEHIK-EE/tedi-design-system/issues/782)) ([7e9b58c](https://github.com/TEHIK-EE/tedi-design-system/commit/7e9b58c9a1953e7dec909ba9e95a4517b87ad590))

### BREAKING CHANGES

- **angular-community-components:** remove angular community component
- **angular-community-components:** remove community info button
- **angular-community-components:** remove community feedback-text
- **angular-community-components:** remove community link

# [@tehik-ee/tedi-angular-v2.0.0-rc.2](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-2.0.0-rc.1...angular-2.0.0-rc.2) (2025-05-29)

### Features

- **toggle:** TEDI-Ready Angular component [#692](https://github.com/TEHIK-EE/tedi-design-system/issues/692) ([#834](https://github.com/TEHIK-EE/tedi-design-system/issues/834)) ([e2d4a01](https://github.com/TEHIK-EE/tedi-design-system/commit/e2d4a01c24e941bbf2f089ca0a09bd0cd7ee6128))

# [@tehik-ee/tedi-angular-v2.0.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.23...angular-2.0.0-rc.1) (2025-05-29)

### Bug Fixes

- **angular-community-components:** remove deprecated angular community components [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) ([#833](https://github.com/TEHIK-EE/tedi-design-system/issues/833)) ([aedd8d0](https://github.com/TEHIK-EE/tedi-design-system/commit/aedd8d07d9200f680048ff6c48724c9927f7f477))

### BREAKING CHANGES

- **angular-community-components:** remove angular community component
- **angular-community-components:** remove community info button
- **angular-community-components:** remove community feedback-text
- **angular-community-components:** remove community link

# [@tehik-ee/tedi-angular-v1.7.0-rc.23](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.22...angular-1.7.0-rc.23) (2025-05-29)

### Features

- **toggle:** TEDI-Ready Angular component [#692](https://github.com/TEHIK-EE/tedi-design-system/issues/692) ([#834](https://github.com/TEHIK-EE/tedi-design-system/issues/834)) ([e2d4a01](https://github.com/TEHIK-EE/tedi-design-system/commit/e2d4a01c24e941bbf2f089ca0a09bd0cd7ee6128))

# [@tehik-ee/tedi-angular-v2.0.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.23...angular-2.0.0-rc.1) (2025-05-29)

### Bug Fixes

- **angular-community-components:** remove deprecated angular community components [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) ([#833](https://github.com/TEHIK-EE/tedi-design-system/issues/833)) ([aedd8d0](https://github.com/TEHIK-EE/tedi-design-system/commit/aedd8d07d9200f680048ff6c48724c9927f7f477))

### BREAKING CHANGES

- **angular-community-components:** remove angular community component
- **angular-community-components:** remove community info button
- **angular-community-components:** remove community feedback-text
- **angular-community-components:** remove community link

# [@tehik-ee/tedi-angular-v1.7.0-rc.23](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.22...angular-1.7.0-rc.23) (2025-05-29)

### Features

- **toggle:** TEDI-Ready Angular component [#692](https://github.com/TEHIK-EE/tedi-design-system/issues/692) ([#834](https://github.com/TEHIK-EE/tedi-design-system/issues/834)) ([e2d4a01](https://github.com/TEHIK-EE/tedi-design-system/commit/e2d4a01c24e941bbf2f089ca0a09bd0cd7ee6128))

# [@tehik-ee/tedi-angular-v2.0.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.23...angular-2.0.0-rc.1) (2025-05-29)

### Bug Fixes

- **angular-community-components:** remove deprecated angular community components [#830](https://github.com/TEHIK-EE/tedi-design-system/issues/830) ([#833](https://github.com/TEHIK-EE/tedi-design-system/issues/833)) ([aedd8d0](https://github.com/TEHIK-EE/tedi-design-system/commit/aedd8d07d9200f680048ff6c48724c9927f7f477))

### BREAKING CHANGES

- **angular-community-components:** remove angular community component
- **angular-community-components:** remove community info button
- **angular-community-components:** remove community feedback-text
- **angular-community-components:** remove community link

# [@tehik-ee/tedi-angular-v1.7.0-rc.23](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.22...angular-1.7.0-rc.23) (2025-05-29)

### Features

- **translations:** add translation service [#575](https://github.com/TEHIK-EE/tedi-design-system/issues/575) ([#782](https://github.com/TEHIK-EE/tedi-design-system/issues/782)) ([7e9b58c](https://github.com/TEHIK-EE/tedi-design-system/commit/7e9b58c9a1953e7dec909ba9e95a4517b87ad590))

# [@tehik-ee/tedi-angular-v1.7.0-rc.22](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.21...angular-1.7.0-rc.22) (2025-05-28)

### Bug Fixes

- **button:** Button text rendering [#824](https://github.com/TEHIK-EE/tedi-design-system/issues/824) ([#825](https://github.com/TEHIK-EE/tedi-design-system/issues/825)) ([064752b](https://github.com/TEHIK-EE/tedi-design-system/commit/064752bf404508e8cea2e50d33f4d6e5efa9b113))

### Features

- **text-group:** textgroup tedi ready component [#795](https://github.com/TEHIK-EE/tedi-design-system/issues/795) ([#817](https://github.com/TEHIK-EE/tedi-design-system/issues/817)) ([70ef84c](https://github.com/TEHIK-EE/tedi-design-system/commit/70ef84c25c08c2ddf5b30d3c7fb9b4db72a5868f))

# [@tehik-ee/tedi-angular-v1.7.0-rc.21](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.20...angular-1.7.0-rc.21) (2025-05-28)

### Bug Fixes

- **build:** fix imports [#773](https://github.com/TEHIK-EE/tedi-design-system/issues/773) ([be085ad](https://github.com/TEHIK-EE/tedi-design-system/commit/be085ad601fa104897521764139680c54101e672))

### Features

- **collapse:** TEDI-Ready component [#777](https://github.com/TEHIK-EE/tedi-design-system/issues/777) ([#822](https://github.com/TEHIK-EE/tedi-design-system/issues/822)) ([9efe2d5](https://github.com/TEHIK-EE/tedi-design-system/commit/9efe2d50f79d115c9f53b1310ee0d891830fe686))
- **community-tag:** Community tag component [#813](https://github.com/TEHIK-EE/tedi-design-system/issues/813) ([#818](https://github.com/TEHIK-EE/tedi-design-system/issues/818)) ([ba7e406](https://github.com/TEHIK-EE/tedi-design-system/commit/ba7e4062ae89005d2ee53b7739a1266b98e7b8f1))
- **label:** TEDI-Ready Angular component [#631](https://github.com/TEHIK-EE/tedi-design-system/issues/631) ([#812](https://github.com/TEHIK-EE/tedi-design-system/issues/812)) ([53dad25](https://github.com/TEHIK-EE/tedi-design-system/commit/53dad253a78b7ad034cd4852d110e89587a38600)), closes [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792)
- **number-field:** TEDI-Ready Angular component [#773](https://github.com/TEHIK-EE/tedi-design-system/issues/773) ([#823](https://github.com/TEHIK-EE/tedi-design-system/issues/823)) ([eba4192](https://github.com/TEHIK-EE/tedi-design-system/commit/eba41926923953c9a83bf1c9cc9fae60437d248c)), closes [#631](https://github.com/TEHIK-EE/tedi-design-system/issues/631) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) [#631](https://github.com/TEHIK-EE/tedi-design-system/issues/631) [#631](https://github.com/TEHIK-EE/tedi-design-system/issues/631) [#631](https://github.com/TEHIK-EE/tedi-design-system/issues/631) [#631](https://github.com/TEHIK-EE/tedi-design-system/issues/631)

# [@tehik-ee/tedi-angular-v1.7.0-rc.20](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.19...angular-1.7.0-rc.20) (2025-05-23)

### Features

- **tooltip:** TEDI-Ready component [#792](https://github.com/TEHIK-EE/tedi-design-system/issues/792) ([#810](https://github.com/TEHIK-EE/tedi-design-system/issues/810)) ([444581d](https://github.com/TEHIK-EE/tedi-design-system/commit/444581d346998ff8bfa4285b56dc8be81c8f7922))

# [@tehik-ee/tedi-angular-v1.7.0-rc.19](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.18...angular-1.7.0-rc.19) (2025-05-21)

### Features

- **community-form-search:** Add controlValueAccessor methods [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([655a840](https://github.com/TEHIK-EE/tedi-design-system/commit/655a840233a9b0c90685da70542d7a96d1d773fa))
- **community-form-search:** Add disabled state + fix the button sizes [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([18e006b](https://github.com/TEHIK-EE/tedi-design-system/commit/18e006b6605e9f3dbe447056082ca142b688f4db))
- **community-form-search:** Add textfield ID [@input](https://github.com/input) for accessibility [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([b10c8d4](https://github.com/TEHIK-EE/tedi-design-system/commit/b10c8d44532f5e3ce936fd2a2e493294c1902b81))
- **community-form-search:** Added closing button + search btn func + backdrop btn func [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([caf0295](https://github.com/TEHIK-EE/tedi-design-system/commit/caf02955b8e91188c115aee8ce25af862eb794a6))
- **community-form-search:** Before focus trap stuff [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([c342b3b](https://github.com/TEHIK-EE/tedi-design-system/commit/c342b3be08c4a694e0d34ef076996839efcca2c0))
- **community-form-search:** Change functions in template after name change. [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([8efc922](https://github.com/TEHIK-EE/tedi-design-system/commit/8efc922dcc6b6d22c555fda512b7393afa7d5c32))
- **community-form-search:** Code review fixes [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([8fe7add](https://github.com/TEHIK-EE/tedi-design-system/commit/8fe7add05df102129c5d30655c248e60f56a9c8d))
- **community-form-search:** Fix last a11y issue. [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([5715f2d](https://github.com/TEHIK-EE/tedi-design-system/commit/5715f2df1d34b94d90db62e6db23b4641e519d17))
- **community-form-search:** Fix rendering of options with description [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([509f7f3](https://github.com/TEHIK-EE/tedi-design-system/commit/509f7f330a615c76f0bf45396028bb69bbf03cee))
- **community-form-search:** Fix stories [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([0c16a62](https://github.com/TEHIK-EE/tedi-design-system/commit/0c16a6298b4ce339db7784b335ecd96fc3a59847))
- **community-form-search:** Fixed footer + noResultText + separators [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([46abd9d](https://github.com/TEHIK-EE/tedi-design-system/commit/46abd9da012a2321c01a3f2556cf1e244838ada0))
- **community-form-search:** implement CVA disabled + cleanup [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([a2ff393](https://github.com/TEHIK-EE/tedi-design-system/commit/a2ff393e7981d6e25eb8449f116bca6f0f721444))
- **community-form-search:** Implementation with cdkMenu and hidden trigger [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([c2b3a09](https://github.com/TEHIK-EE/tedi-design-system/commit/c2b3a094cc1fe56775afa9705f75a803d413573d))
- **community-form-search:** Implementation with cdkMenu and hidden trigger [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([e227359](https://github.com/TEHIK-EE/tedi-design-system/commit/e22735972409860fd0aebf53ec97af4c6a4b94d3))
- **community-form-search:** More code review fixes [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([b254ec6](https://github.com/TEHIK-EE/tedi-design-system/commit/b254ec6a0dafcd3679171d9e21fbea39e23b9207))
- **community-form-search:** Remove uncommented code [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([7626a3b](https://github.com/TEHIK-EE/tedi-design-system/commit/7626a3bd0c6a630a138840ce886a09aa3e79a848))
- **community-form-search:** Removed extra classes from option [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([23a708d](https://github.com/TEHIK-EE/tedi-design-system/commit/23a708de73da23e06c795816c30729bfe8017a8b))
- **community-form-search:** Removed extra wrapper div over options [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([3953c86](https://github.com/TEHIK-EE/tedi-design-system/commit/3953c863187b426e098ab9062a7a6b2351acc9ad))
- **community-form-search:** Removed unneccessary input bindings [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([1d63a13](https://github.com/TEHIK-EE/tedi-design-system/commit/1d63a133ad22ae84f2327aa2ca5508d6e6ff2cbf))
- **community-form-search:** Rewrite using cdkoverlay to handle keyboard accessibility better [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([1f52c91](https://github.com/TEHIK-EE/tedi-design-system/commit/1f52c91f0c0f10b976c1008dfb294706008238f3))
- **community-form-search:** Search component poc [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([838824c](https://github.com/TEHIK-EE/tedi-design-system/commit/838824cfc49dbe4fb3ddd12d449a1063b78d82b3))
- **community-form-search:** Search component poc with cdkOverlay + cdkMenu [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([40d689b](https://github.com/TEHIK-EE/tedi-design-system/commit/40d689b3872a6bf97ce1d3b6c956fa558bc8d616))
- **community-form-search:** Search component poc with cdkOverlay + cdkMenu [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([b0424b0](https://github.com/TEHIK-EE/tedi-design-system/commit/b0424b00f2587dd19ef8c7b7926d42357e236b59))
- **community-form-search:** search/autocomplete poc [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([8e4c9cd](https://github.com/TEHIK-EE/tedi-design-system/commit/8e4c9cdeea2a5f2f09aba06b022181b76c4f8567))
- **community-form-search:** Update from RC and fix closing-button usage [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([2808691](https://github.com/TEHIK-EE/tedi-design-system/commit/2808691d8ca86178e408df7d01000a16786b5bc7))
- **form-search:** Search component poc [#766](https://github.com/TEHIK-EE/tedi-design-system/issues/766) ([3ee9ac0](https://github.com/TEHIK-EE/tedi-design-system/commit/3ee9ac0f68657235fc2257b2a33813d7d69c45fc))

# [@tehik-ee/tedi-angular-v1.7.0-rc.18](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.17...angular-1.7.0-rc.18) (2025-05-19)

### Features

- **alert:** Alert community component [#751](https://github.com/TEHIK-EE/tedi-design-system/issues/751) ([#771](https://github.com/TEHIK-EE/tedi-design-system/issues/771)) ([6e98717](https://github.com/TEHIK-EE/tedi-design-system/commit/6e987172fdcd9f9574f1ab2aaf0d4203ecba5c9e)), closes [#571](https://github.com/TEHIK-EE/tedi-design-system/issues/571) [#571](https://github.com/TEHIK-EE/tedi-design-system/issues/571) [#712](https://github.com/TEHIK-EE/tedi-design-system/issues/712) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640)

# [@tehik-ee/tedi-angular-v1.7.0-rc.17](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.16...angular-1.7.0-rc.17) (2025-05-19)

### Features

- **input-group:** add angular community component [#747](https://github.com/TEHIK-EE/tedi-design-system/issues/747) ([#797](https://github.com/TEHIK-EE/tedi-design-system/issues/797)) ([88e503e](https://github.com/TEHIK-EE/tedi-design-system/commit/88e503e5f94f041ef2f1af45ab14f553697cd0bd)), closes [#780](https://github.com/TEHIK-EE/tedi-design-system/issues/780)

# [@tehik-ee/tedi-angular-v1.7.0-rc.16](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.15...angular-1.7.0-rc.16) (2025-05-19)

### Features

- **form-select:** Add max height and scrollbar to select dropdown [#640](https://github.com/TEHIK-EE/tedi-design-system/issues/640) ([#796](https://github.com/TEHIK-EE/tedi-design-system/issues/796)) ([f0c3d62](https://github.com/TEHIK-EE/tedi-design-system/commit/f0c3d6292545a41813f1abd4ec9ff97da1a87dd6))

# [@tehik-ee/tedi-angular-v1.7.0-rc.15](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.14...angular-1.7.0-rc.15) (2025-05-14)

### Features

- **card:** Add missing variables [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([4547883](https://github.com/TEHIK-EE/tedi-design-system/commit/4547883e286178b89ae023d3c97b2d47b51c9b3a))

# [@tehik-ee/tedi-angular-v1.7.0-rc.14](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.13...angular-1.7.0-rc.14) (2025-05-13)

### Features

- **feedback-text:** TEDI-Ready component [#783](https://github.com/TEHIK-EE/tedi-design-system/issues/783) ([#785](https://github.com/TEHIK-EE/tedi-design-system/issues/785)) ([1eb0d68](https://github.com/TEHIK-EE/tedi-design-system/commit/1eb0d68175df25952baf88e5a741c3eb99e48edc))

# [@tehik-ee/tedi-angular-v1.7.0-rc.13](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.12...angular-1.7.0-rc.13) (2025-05-13)

### Features

- **button:** TEDI-Ready Angular component [#768](https://github.com/TEHIK-EE/tedi-design-system/issues/768) ([#779](https://github.com/TEHIK-EE/tedi-design-system/issues/779)) ([8838198](https://github.com/TEHIK-EE/tedi-design-system/commit/88381981d5f7b42a6b74a94677f00da9b60d10f0)), closes [#756](https://github.com/TEHIK-EE/tedi-design-system/issues/756)

# [@tehik-ee/tedi-angular-v1.7.0-rc.12](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.11...angular-1.7.0-rc.12) (2025-05-13)

### Features

- **info-button:** TEDI-Ready component [#769](https://github.com/TEHIK-EE/tedi-design-system/issues/769) ([#781](https://github.com/TEHIK-EE/tedi-design-system/issues/781)) ([820aef8](https://github.com/TEHIK-EE/tedi-design-system/commit/820aef8e52f13c5718ced2c8230a7da847987aee))

# [@tehik-ee/tedi-angular-v1.7.0-rc.11](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.10...angular-1.7.0-rc.11) (2025-05-12)

### Bug Fixes

- **rc release:** fix tedi-ready index.ts barrel files [#756](https://github.com/TEHIK-EE/tedi-design-system/issues/756) ([e4f43b4](https://github.com/TEHIK-EE/tedi-design-system/commit/e4f43b41ea28814fd8f6bf79aa83d15616a31057))

# [@tehik-ee/tedi-angular-v1.7.0-rc.10](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.9...angular-1.7.0-rc.10) (2025-05-12)

### Bug Fixes

- **rc release:** fix imports and index.ts barrel files [#756](https://github.com/TEHIK-EE/tedi-design-system/issues/756) ([7f2664d](https://github.com/TEHIK-EE/tedi-design-system/commit/7f2664d2152dcb8fdcc9764e04428c3b366226b9))

### Features

- **link:** TEDI-Ready component [#756](https://github.com/TEHIK-EE/tedi-design-system/issues/756) ([#774](https://github.com/TEHIK-EE/tedi-design-system/issues/774)) ([b9487d3](https://github.com/TEHIK-EE/tedi-design-system/commit/b9487d3cbd2e78ef0d2be9963ff9114192572d45))

# [@tehik-ee/tedi-angular-v1.7.0-rc.9](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.8...angular-1.7.0-rc.9) (2025-05-12)

### Features

- **toggle:** TEDI Angular community toggle component [#693](https://github.com/TEHIK-EE/tedi-design-system/issues/693) ([#737](https://github.com/TEHIK-EE/tedi-design-system/issues/737)) ([b328b95](https://github.com/TEHIK-EE/tedi-design-system/commit/b328b957d647322c706a973f6c57a7c7e0617550))

# [@tehik-ee/tedi-angular-v1.7.0-rc.8](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.7...angular-1.7.0-rc.8) (2025-05-07)

### Features

- **scss:** responsive-style scss function uptade ([#749](https://github.com/TEHIK-EE/tedi-design-system/issues/749)) ([975ef75](https://github.com/TEHIK-EE/tedi-design-system/commit/975ef75c91ea99c5c740f5a92dd647007230092c)), closes [#748](https://github.com/TEHIK-EE/tedi-design-system/issues/748) [#748](https://github.com/TEHIK-EE/tedi-design-system/issues/748)

# [@tehik-ee/tedi-angular-v1.7.0-rc.7](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.6...angular-1.7.0-rc.7) (2025-05-05)

### Bug Fixes

- **list:** list view padding issues fixed on on moblile phones [#738](https://github.com/TEHIK-EE/tedi-design-system/issues/738) ([#750](https://github.com/TEHIK-EE/tedi-design-system/issues/750)) ([21bd4b8](https://github.com/TEHIK-EE/tedi-design-system/commit/21bd4b8ee79e1effb4a6e3be94464dab517ed158))

# [@tehik-ee/tedi-angular-v1.7.0-rc.6](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.5...angular-1.7.0-rc.6) (2025-05-02)

### Features

- **form-textarea:** Add TEDI-Angular textarea component [#639](https://github.com/TEHIK-EE/tedi-design-system/issues/639) ([#725](https://github.com/TEHIK-EE/tedi-design-system/issues/725)) ([6fa4d01](https://github.com/TEHIK-EE/tedi-design-system/commit/6fa4d017bc58a22dfb560a016fb90b0a7ebbec6e))

# [@tehik-ee/tedi-angular-v1.7.0-rc.5](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.4...angular-1.7.0-rc.5) (2025-04-30)

### Features

- **collapse:** angular community collapse component [#716](https://github.com/TEHIK-EE/tedi-design-system/issues/716) ([#726](https://github.com/TEHIK-EE/tedi-design-system/issues/726)) ([e4e65bb](https://github.com/TEHIK-EE/tedi-design-system/commit/e4e65bb8b4d9f411a9bd6a4cb21b27923c0cfc93))

# [@tehik-ee/tedi-angular-v1.7.0-rc.4](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.3...angular-1.7.0-rc.4) (2025-04-29)

### Features

- **radio:** community radio ([#710](https://github.com/TEHIK-EE/tedi-design-system/issues/710)) ([cdd81f3](https://github.com/TEHIK-EE/tedi-design-system/commit/cdd81f30afa8d5e9d41ca02b6db4f4d49e332745)), closes [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682) [#682](https://github.com/TEHIK-EE/tedi-design-system/issues/682)

# [@tehik-ee/tedi-angular-v1.7.0-rc.3](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.2...angular-1.7.0-rc.3) (2025-04-28)

### Features

- **list:** Angular list items color input update ([#729](https://github.com/TEHIK-EE/tedi-design-system/issues/729)) ([aea1208](https://github.com/TEHIK-EE/tedi-design-system/commit/aea1208456f4b0aa4524a473cdaf6fa99e8d5860)), closes [#521](https://github.com/TEHIK-EE/tedi-design-system/issues/521) [#521](https://github.com/TEHIK-EE/tedi-design-system/issues/521) [#521](https://github.com/TEHIK-EE/tedi-design-system/issues/521) [#521](https://github.com/TEHIK-EE/tedi-design-system/issues/521) [#521](https://github.com/TEHIK-EE/tedi-design-system/issues/521) [#521](https://github.com/TEHIK-EE/tedi-design-system/issues/521)

# [@tehik-ee/tedi-angular-v1.7.0-rc.2](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.7.0-rc.1...angular-1.7.0-rc.2) (2025-04-28)

### Features

- **tooltip:** Angular community tooltip [#669](https://github.com/TEHIK-EE/tedi-design-system/issues/669) ([#713](https://github.com/TEHIK-EE/tedi-design-system/issues/713)) ([3c80915](https://github.com/TEHIK-EE/tedi-design-system/commit/3c8091523c4c61cbba070595ccadd66defe9b301))

# [@tehik-ee/tedi-angular-v1.7.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0...angular-1.7.0-rc.1) (2025-04-24)

### Features

- **styles:** testing release [#000](https://github.com/TEHIK-EE/tedi-design-system/issues/000) ([20544fa](https://github.com/TEHIK-EE/tedi-design-system/commit/20544fad15a443ef970f299e56e9e9be6eb309ce))

# [@tehik-ee/tedi-angular-v1.6.0](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.5.0...angular-1.6.0) (2025-04-24)

### Bug Fixes

- **col, row:** fix component selectors and html [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680) ([#683](https://github.com/TEHIK-EE/tedi-design-system/issues/683)) ([a6fb4b7](https://github.com/TEHIK-EE/tedi-design-system/commit/a6fb4b7949a8b5319a7f859f521ca9452defe90e)), closes [#673](https://github.com/TEHIK-EE/tedi-design-system/issues/673) [#675](https://github.com/TEHIK-EE/tedi-design-system/issues/675) [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678) [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678)
- **icon:** fix component element [#673](https://github.com/TEHIK-EE/tedi-design-system/issues/673) ([#674](https://github.com/TEHIK-EE/tedi-design-system/issues/674)) ([98b5974](https://github.com/TEHIK-EE/tedi-design-system/commit/98b59743c59cd49fc3eb4de824b2e522f06bd9c0))
- **list:** list component selector [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678) ([#679](https://github.com/TEHIK-EE/tedi-design-system/issues/679)) ([240377c](https://github.com/TEHIK-EE/tedi-design-system/commit/240377cfe7edc363a0f24f1d16c5b1a4e941315d)), closes [#673](https://github.com/TEHIK-EE/tedi-design-system/issues/673) [#675](https://github.com/TEHIK-EE/tedi-design-system/issues/675)
- **spinner:** fix component selector [#684](https://github.com/TEHIK-EE/tedi-design-system/issues/684) ([#685](https://github.com/TEHIK-EE/tedi-design-system/issues/685)) ([3c54b61](https://github.com/TEHIK-EE/tedi-design-system/commit/3c54b614196c683687fbc9ba258fe00056500197)), closes [#673](https://github.com/TEHIK-EE/tedi-design-system/issues/673) [#675](https://github.com/TEHIK-EE/tedi-design-system/issues/675) [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678) [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678) [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680) [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680) [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680)
- **typography:** fix component selector ([#677](https://github.com/TEHIK-EE/tedi-design-system/issues/677)) ([f885832](https://github.com/TEHIK-EE/tedi-design-system/commit/f885832230b2ca316a0fb50cf254adac07a67dad)), closes [#673](https://github.com/TEHIK-EE/tedi-design-system/issues/673) [#675](https://github.com/TEHIK-EE/tedi-design-system/issues/675)
- **vertical-spacing:** Adding vertical spacing to public-api.ts [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([c449ae6](https://github.com/TEHIK-EE/tedi-design-system/commit/c449ae6aa0b1129690d4422c9345737240adb0de))
- **vertical-spacing:** fixing lint errors [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([c0d3b2d](https://github.com/TEHIK-EE/tedi-design-system/commit/c0d3b2db648911a9cda566eb473053418722e6ed))
- **vertical-spacing:** updating rem to em [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([125e12d](https://github.com/TEHIK-EE/tedi-design-system/commit/125e12de1c8f563e3351e042f9f528a5113db729))
- **vertical-spacing:** updating storybook path [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([a34b2c4](https://github.com/TEHIK-EE/tedi-design-system/commit/a34b2c41ae7d03830c5ba43f48f8a2c134c880ce))
- **vertical-spacing:** updating unit tests [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([1d57525](https://github.com/TEHIK-EE/tedi-design-system/commit/1d57525cebef64e3eb14cfb40573ce998357b0fd))

### Features

- **styles:** testing release [#000](https://github.com/TEHIK-EE/tedi-design-system/issues/000) ([20544fa](https://github.com/TEHIK-EE/tedi-design-system/commit/20544fad15a443ef970f299e56e9e9be6eb309ce))

# [@tehik-ee/tedi-angular-v1.6.0-rc.15](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.14...angular-1.6.0-rc.15) (2025-04-24)

- **accordion:** create community accordion component [#552](https://github.com/TEHIK-EE/tedi-design-system/issues/552) ([#662](https://github.com/TEHIK-EE/tedi-design-system/issues/662)) ([2e1d47c](https://github.com/TEHIK-EE/tedi-design-system/commit/2e1d47cc17fba9252ed3df282d9d20fad28e0242))
- **card:** Add communtity card docs [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([12a66f9](https://github.com/TEHIK-EE/tedi-design-system/commit/12a66f92f0fc8a5a53f97246c5106d1cc1ed499a))
- **card:** Change card folder structure [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([d6100bd](https://github.com/TEHIK-EE/tedi-design-system/commit/d6100bd416fe944fa88ee9a69acc1e9bb37f0efe))
- **card:** communtity card [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([b512a7c](https://github.com/TEHIK-EE/tedi-design-system/commit/b512a7ca209fff5b0d872f8ae44f1d4a2a5e3104))
- **card:** Enable card padding overrides, update stories [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([b621bb9](https://github.com/TEHIK-EE/tedi-design-system/commit/b621bb9953b1e569a7dcff1f59016ca127d79cff))
- **card:** Fix sass deprecation warnings [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([3f74637](https://github.com/TEHIK-EE/tedi-design-system/commit/3f7463716b83c76bdf0af83b4b3ed209b499595f))
- **card:** Fix story imports [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([5c66b93](https://github.com/TEHIK-EE/tedi-design-system/commit/5c66b939a456e2cd9567ff7efe99c3bd48d122a1))
- **card:** fix variables [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([955cef7](https://github.com/TEHIK-EE/tedi-design-system/commit/955cef7712d0fce55b46eb2b6dd86e27f372e618))
- **card:** Move card component to new folder [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([ed9d022](https://github.com/TEHIK-EE/tedi-design-system/commit/ed9d02231b958d39c1b85a87a5606cbbd442c687))
- **card:** Remove unecessary file [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([3d7ac85](https://github.com/TEHIK-EE/tedi-design-system/commit/3d7ac8507e96c490f4c7286245f94f54b2dbccf8))
- **card:** Remove unused import [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([7350421](https://github.com/TEHIK-EE/tedi-design-system/commit/73504219abb6205d3b8da38b6de920f4035dac71))
- **cards:** Update card story render functions to display HTML [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([4a7b8a2](https://github.com/TEHIK-EE/tedi-design-system/commit/4a7b8a26f3f0f4e9e0acb1cf83db0a1cf54619da))
- **card:** Update card stories [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([89e1568](https://github.com/TEHIK-EE/tedi-design-system/commit/89e1568d3f9f307f649b60ee920d882e6b9725b5))
- **documentation:** add get started and badges docs [#699](https://github.com/TEHIK-EE/tedi-design-system/issues/699) ([#701](https://github.com/TEHIK-EE/tedi-design-system/issues/701)) ([d7b9e97](https://github.com/TEHIK-EE/tedi-design-system/commit/d7b9e9726d93f35e8b1dd68e5a869e94d37048dc))
- **feedback-text:** Community Angular feedback-text component [#654](https://github.com/TEHIK-EE/tedi-design-system/issues/654) ([#661](https://github.com/TEHIK-EE/tedi-design-system/issues/661)) ([e3dfd59](https://github.com/TEHIK-EE/tedi-design-system/commit/e3dfd5945ef337bbc1596565323d8fffb5663f24))
- **form-label:** Community Angular form label component [#637](https://github.com/TEHIK-EE/tedi-design-system/issues/637) ([#672](https://github.com/TEHIK-EE/tedi-design-system/issues/672)) ([18edd87](https://github.com/TEHIK-EE/tedi-design-system/commit/18edd875300af75ed1812b2f1a21e1483880a21f)), closes [#650](https://github.com/TEHIK-EE/tedi-design-system/issues/650)
- **form-text-field:** Community form-field & tedi-input directive ([#688](https://github.com/TEHIK-EE/tedi-design-system/issues/688)) ([5cc9add](https://github.com/TEHIK-EE/tedi-design-system/commit/5cc9adde08d5ec9ef756369788fe0e6e04b51bf6)), closes [#638](https://github.com/TEHIK-EE/tedi-design-system/issues/638) [#638](https://github.com/TEHIK-EE/tedi-design-system/issues/638) [#638](https://github.com/TEHIK-EE/tedi-design-system/issues/638)
- **grid:** TEDI-Ready Angular Grid components [#564](https://github.com/TEHIK-EE/tedi-design-system/issues/564) ([#619](https://github.com/TEHIK-EE/tedi-design-system/issues/619)) ([9ee386d](https://github.com/TEHIK-EE/tedi-design-system/commit/9ee386dac06570935472661a7ac10d1883d66614)), closes [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587)
- **info-button:** info button communtiy component [#630](https://github.com/TEHIK-EE/tedi-design-system/issues/630) ([#663](https://github.com/TEHIK-EE/tedi-design-system/issues/663)) ([1fafab5](https://github.com/TEHIK-EE/tedi-design-system/commit/1fafab5b3ce7bbe6a896b168569174ecc803982d)), closes [#637](https://github.com/TEHIK-EE/tedi-design-system/issues/637) [#672](https://github.com/TEHIK-EE/tedi-design-system/issues/672) [#650](https://github.com/TEHIK-EE/tedi-design-system/issues/650) [#637](https://github.com/TEHIK-EE/tedi-design-system/issues/637) [#637](https://github.com/TEHIK-EE/tedi-design-system/issues/637)
- **link:** TEDI-Angular Community Link [#621](https://github.com/TEHIK-EE/tedi-design-system/issues/621) ([#653](https://github.com/TEHIK-EE/tedi-design-system/issues/653)) ([a62d394](https://github.com/TEHIK-EE/tedi-design-system/commit/a62d39491ca3f324bc512a49fa03c8f5ab444458))
- **number-field:** TEDI Angular Community component [#665](https://github.com/TEHIK-EE/tedi-design-system/issues/665) ([#690](https://github.com/TEHIK-EE/tedi-design-system/issues/690)) ([29c0a5a](https://github.com/TEHIK-EE/tedi-design-system/commit/29c0a5ab69e0c81037e48f35dc74052bb597fde7)), closes [#654](https://github.com/TEHIK-EE/tedi-design-system/issues/654) [#654](https://github.com/TEHIK-EE/tedi-design-system/issues/654) [#654](https://github.com/TEHIK-EE/tedi-design-system/issues/654) [#654](https://github.com/TEHIK-EE/tedi-design-system/issues/654) [#654](https://github.com/TEHIK-EE/tedi-design-system/issues/654) [#673](https://github.com/TEHIK-EE/tedi-design-system/issues/673) [#675](https://github.com/TEHIK-EE/tedi-design-system/issues/675) [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678) [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678) [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680) [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680) [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680) [#684](https://github.com/TEHIK-EE/tedi-design-system/issues/684)
- **select:** TEDI Select development [#333](https://github.com/TEHIK-EE/tedi-design-system/issues/333) ([#670](https://github.com/TEHIK-EE/tedi-design-system/issues/670)) ([7d1c768](https://github.com/TEHIK-EE/tedi-design-system/commit/7d1c7684e10b91baa2ca969d696e063f273da51f))
- **text-group:** add text group component with horizontal and vertic… ([#687](https://github.com/TEHIK-EE/tedi-design-system/issues/687)) ([7860191](https://github.com/TEHIK-EE/tedi-design-system/commit/78601910e65b400e5447fd2c2742170438fafa99)), closes [#664](https://github.com/TEHIK-EE/tedi-design-system/issues/664) [#664](https://github.com/TEHIK-EE/tedi-design-system/issues/664) [#664](https://github.com/TEHIK-EE/tedi-design-system/issues/664) [#664](https://github.com/TEHIK-EE/tedi-design-system/issues/664) [#664](https://github.com/TEHIK-EE/tedi-design-system/issues/664) [#664](https://github.com/TEHIK-EE/tedi-design-system/issues/664)
- **vertical-spacing-item:** directive for adding vertical space to a single container [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([4113438](https://github.com/TEHIK-EE/tedi-design-system/commit/4113438aae18139612393ecd84ac392cdc2f7644))
- **vertical-spacing:** add status to stories [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([9042e51](https://github.com/TEHIK-EE/tedi-design-system/commit/9042e512dd93b4b9c78e824504bd58f54b98273a))
- **vertical-spacing:** add status to stories [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([142a365](https://github.com/TEHIK-EE/tedi-design-system/commit/142a365d4214626d199e02997061e4029adeece3))
- **vertical-spacing:** Directive base and first story [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([3e39231](https://github.com/TEHIK-EE/tedi-design-system/commit/3e392319326899554878f32a13f3d1014327ab6e))
- **vertical-spacing:** Directive base and first story [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([bee3d48](https://github.com/TEHIK-EE/tedi-design-system/commit/bee3d486460d37754e9a98457e0212784727acf4))
- **vertical-spacing:** fix styles [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([02015f2](https://github.com/TEHIK-EE/tedi-design-system/commit/02015f2a389b0ba76ffbafac103eca5ece17ac6f))
- **vertical-spacing:** refactor styles and add vertical-spacing directive styles [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([185d928](https://github.com/TEHIK-EE/tedi-design-system/commit/185d928c8a93ae51169d44aa30e9046df763e8af))
- **verticalSpacing:** Updated directive to use CSS to add margin [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([968c910](https://github.com/TEHIK-EE/tedi-design-system/commit/968c910c04b7a5e73465be10898d8515d862a7df))

# [@tehik-ee/tedi-angular-v1.6.0](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.5.0...angular-1.6.0) (2025-04-24)

### Features

- **documentation:** add get started and badges docs [#699](https://github.com/TEHIK-EE/tedi-design-system/issues/699) ([#701](https://github.com/TEHIK-EE/tedi-design-system/issues/701)) ([d7b9e97](https://github.com/TEHIK-EE/tedi-design-system/commit/d7b9e9726d93f35e8b1dd68e5a869e94d37048dc))

# [@tehik-ee/tedi-angular-v1.6.0-rc.13](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.12...angular-1.6.0-rc.13) (2025-04-22)

### Features

- **number-field:** TEDI Angular Community component [#665](https://github.com/TEHIK-EE/tedi-design-system/issues/665) ([#690](https://github.com/TEHIK-EE/tedi-design-system/issues/690)) ([29c0a5a](https://github.com/TEHIK-EE/tedi-design-system/commit/29c0a5ab69e0c81037e48f35dc74052bb597fde7)), closes [#654](https://github.com/TEHIK-EE/tedi-design-system/issues/654) [#654](https://github.com/TEHIK-EE/tedi-design-system/issues/654) [#654](https://github.com/TEHIK-EE/tedi-design-system/issues/654) [#654](https://github.com/TEHIK-EE/tedi-design-system/issues/654) [#654](https://github.com/TEHIK-EE/tedi-design-system/issues/654) [#673](https://github.com/TEHIK-EE/tedi-design-system/issues/673) [#675](https://github.com/TEHIK-EE/tedi-design-system/issues/675) [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678) [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678) [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680) [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680) [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680) [#684](https://github.com/TEHIK-EE/tedi-design-system/issues/684)

# [@tehik-ee/tedi-angular-v1.6.0-rc.12](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.11...angular-1.6.0-rc.12) (2025-04-14)

### Features

- **text-group:** add text group component with horizontal and vertic… ([#687](https://github.com/TEHIK-EE/tedi-design-system/issues/687)) ([7860191](https://github.com/TEHIK-EE/tedi-design-system/commit/78601910e65b400e5447fd2c2742170438fafa99)), closes [#664](https://github.com/TEHIK-EE/tedi-design-system/issues/664) [#664](https://github.com/TEHIK-EE/tedi-design-system/issues/664) [#664](https://github.com/TEHIK-EE/tedi-design-system/issues/664) [#664](https://github.com/TEHIK-EE/tedi-design-system/issues/664) [#664](https://github.com/TEHIK-EE/tedi-design-system/issues/664) [#664](https://github.com/TEHIK-EE/tedi-design-system/issues/664)

# [@tehik-ee/tedi-angular-v1.6.0-rc.11](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.10...angular-1.6.0-rc.11) (2025-04-14)

### Bug Fixes

- **spinner:** fix component selector [#684](https://github.com/TEHIK-EE/tedi-design-system/issues/684) ([#685](https://github.com/TEHIK-EE/tedi-design-system/issues/685)) ([3c54b61](https://github.com/TEHIK-EE/tedi-design-system/commit/3c54b614196c683687fbc9ba258fe00056500197)), closes [#673](https://github.com/TEHIK-EE/tedi-design-system/issues/673) [#675](https://github.com/TEHIK-EE/tedi-design-system/issues/675) [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678) [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678) [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680) [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680) [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680)

# [@tehik-ee/tedi-angular-v1.6.0-rc.10](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.9...angular-1.6.0-rc.10) (2025-04-14)

### Bug Fixes

- **col, row:** fix component selectors and html [#680](https://github.com/TEHIK-EE/tedi-design-system/issues/680) ([#683](https://github.com/TEHIK-EE/tedi-design-system/issues/683)) ([a6fb4b7](https://github.com/TEHIK-EE/tedi-design-system/commit/a6fb4b7949a8b5319a7f859f521ca9452defe90e)), closes [#673](https://github.com/TEHIK-EE/tedi-design-system/issues/673) [#675](https://github.com/TEHIK-EE/tedi-design-system/issues/675) [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678) [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678)

# [@tehik-ee/tedi-angular-v1.6.0-rc.9](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.8...angular-1.6.0-rc.9) (2025-04-14)

### Bug Fixes

- **list:** list component selector [#678](https://github.com/TEHIK-EE/tedi-design-system/issues/678) ([#679](https://github.com/TEHIK-EE/tedi-design-system/issues/679)) ([240377c](https://github.com/TEHIK-EE/tedi-design-system/commit/240377cfe7edc363a0f24f1d16c5b1a4e941315d)), closes [#673](https://github.com/TEHIK-EE/tedi-design-system/issues/673) [#675](https://github.com/TEHIK-EE/tedi-design-system/issues/675)

# [@tehik-ee/tedi-angular-v1.6.0-rc.8](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.7...angular-1.6.0-rc.8) (2025-04-14)

### Bug Fixes

- **typography:** fix component selector ([#677](https://github.com/TEHIK-EE/tedi-design-system/issues/677)) ([f885832](https://github.com/TEHIK-EE/tedi-design-system/commit/f885832230b2ca316a0fb50cf254adac07a67dad)), closes [#673](https://github.com/TEHIK-EE/tedi-design-system/issues/673) [#675](https://github.com/TEHIK-EE/tedi-design-system/issues/675)

# [@tehik-ee/tedi-angular-v1.6.0-rc.7](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.6...angular-1.6.0-rc.7) (2025-04-14)

### Bug Fixes

- **icon:** fix component element [#673](https://github.com/TEHIK-EE/tedi-design-system/issues/673) ([#674](https://github.com/TEHIK-EE/tedi-design-system/issues/674)) ([98b5974](https://github.com/TEHIK-EE/tedi-design-system/commit/98b59743c59cd49fc3eb4de824b2e522f06bd9c0))

### Features

- **form-text-field:** Community form-field & tedi-input directive ([#688](https://github.com/TEHIK-EE/tedi-design-system/issues/688)) ([5cc9add](https://github.com/TEHIK-EE/tedi-design-system/commit/5cc9adde08d5ec9ef756369788fe0e6e04b51bf6)), closes [#638](https://github.com/TEHIK-EE/tedi-design-system/issues/638) [#638](https://github.com/TEHIK-EE/tedi-design-system/issues/638) [#638](https://github.com/TEHIK-EE/tedi-design-system/issues/638)

# [@tehik-ee/tedi-angular-v1.6.0-rc.6](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.5...angular-1.6.0-rc.6) (2025-04-08)

### Features

- **info-button:** info button communtiy component [#630](https://github.com/TEHIK-EE/tedi-design-system/issues/630) ([#663](https://github.com/TEHIK-EE/tedi-design-system/issues/663)) ([1fafab5](https://github.com/TEHIK-EE/tedi-design-system/commit/1fafab5b3ce7bbe6a896b168569174ecc803982d)), closes [#637](https://github.com/TEHIK-EE/tedi-design-system/issues/637) [#672](https://github.com/TEHIK-EE/tedi-design-system/issues/672) [#650](https://github.com/TEHIK-EE/tedi-design-system/issues/650) [#637](https://github.com/TEHIK-EE/tedi-design-system/issues/637) [#637](https://github.com/TEHIK-EE/tedi-design-system/issues/637)

# [@tehik-ee/tedi-angular-v1.6.0-rc.3](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.2...angular-1.6.0-rc.3) (2025-04-08)

### Features

- **card:** Add communtity card docs [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([12a66f9](https://github.com/TEHIK-EE/tedi-design-system/commit/12a66f92f0fc8a5a53f97246c5106d1cc1ed499a))
- **card:** Change card folder structure [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([d6100bd](https://github.com/TEHIK-EE/tedi-design-system/commit/d6100bd416fe944fa88ee9a69acc1e9bb37f0efe))
- **card:** communtity card [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([b512a7c](https://github.com/TEHIK-EE/tedi-design-system/commit/b512a7ca209fff5b0d872f8ae44f1d4a2a5e3104))
- **card:** Enable card padding overrides, update stories [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([b621bb9](https://github.com/TEHIK-EE/tedi-design-system/commit/b621bb9953b1e569a7dcff1f59016ca127d79cff))
- **card:** Fix sass deprecation warnings [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([3f74637](https://github.com/TEHIK-EE/tedi-design-system/commit/3f7463716b83c76bdf0af83b4b3ed209b499595f))
- **card:** Fix story imports [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([5c66b93](https://github.com/TEHIK-EE/tedi-design-system/commit/5c66b939a456e2cd9567ff7efe99c3bd48d122a1))
- **card:** fix variables [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([955cef7](https://github.com/TEHIK-EE/tedi-design-system/commit/955cef7712d0fce55b46eb2b6dd86e27f372e618))
- **card:** Move card component to new folder [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([ed9d022](https://github.com/TEHIK-EE/tedi-design-system/commit/ed9d02231b958d39c1b85a87a5606cbbd442c687))
- **card:** Remove unecessary file [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([3d7ac85](https://github.com/TEHIK-EE/tedi-design-system/commit/3d7ac8507e96c490f4c7286245f94f54b2dbccf8))
- **card:** Remove unused import [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([7350421](https://github.com/TEHIK-EE/tedi-design-system/commit/73504219abb6205d3b8da38b6de920f4035dac71))
- **cards:** Update card story render functions to display HTML [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([4a7b8a2](https://github.com/TEHIK-EE/tedi-design-system/commit/4a7b8a26f3f0f4e9e0acb1cf83db0a1cf54619da))
- **card:** Update card stories [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([89e1568](https://github.com/TEHIK-EE/tedi-design-system/commit/89e1568d3f9f307f649b60ee920d882e6b9725b5))
- **form-label:** Community Angular form label component [#637](https://github.com/TEHIK-EE/tedi-design-system/issues/637) ([#672](https://github.com/TEHIK-EE/tedi-design-system/issues/672)) ([18edd87](https://github.com/TEHIK-EE/tedi-design-system/commit/18edd875300af75ed1812b2f1a21e1483880a21f)), closes [#650](https://github.com/TEHIK-EE/tedi-design-system/issues/650)
- **link:** TEDI-Angular Community Link [#621](https://github.com/TEHIK-EE/tedi-design-system/issues/621) ([#653](https://github.com/TEHIK-EE/tedi-design-system/issues/653)) ([a62d394](https://github.com/TEHIK-EE/tedi-design-system/commit/a62d39491ca3f324bc512a49fa03c8f5ab444458))
- **select:** TEDI Select development [#333](https://github.com/TEHIK-EE/tedi-design-system/issues/333) ([#670](https://github.com/TEHIK-EE/tedi-design-system/issues/670)) ([7d1c768](https://github.com/TEHIK-EE/tedi-design-system/commit/7d1c7684e10b91baa2ca969d696e063f273da51f))

# [@tehik-ee/tedi-angular-v1.6.0-rc.2](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.1...angular-1.6.0-rc.2) (2025-04-01)

### Bug Fixes

# [@tehik-ee/tedi-angular-v1.6.0-rc.5](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.4...angular-1.6.0-rc.5) (2025-04-08)

### Features

- **accordion:** create community accordion component [#552](https://github.com/TEHIK-EE/tedi-design-system/issues/552) ([#662](https://github.com/TEHIK-EE/tedi-design-system/issues/662)) ([2e1d47c](https://github.com/TEHIK-EE/tedi-design-system/commit/2e1d47cc17fba9252ed3df282d9d20fad28e0242))

# [@tehik-ee/tedi-angular-v1.6.0-rc.4](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.3...angular-1.6.0-rc.4) (2025-04-08)

- **vertical-spacing:** Adding vertical spacing to public-api.ts [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([c449ae6](https://github.com/TEHIK-EE/tedi-design-system/commit/c449ae6aa0b1129690d4422c9345737240adb0de))
- **vertical-spacing:** fixing lint errors [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([c0d3b2d](https://github.com/TEHIK-EE/tedi-design-system/commit/c0d3b2db648911a9cda566eb473053418722e6ed))
- **vertical-spacing:** updating rem to em [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([125e12d](https://github.com/TEHIK-EE/tedi-design-system/commit/125e12de1c8f563e3351e042f9f528a5113db729))
- **vertical-spacing:** updating storybook path [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([a34b2c4](https://github.com/TEHIK-EE/tedi-design-system/commit/a34b2c41ae7d03830c5ba43f48f8a2c134c880ce))
- **vertical-spacing:** updating unit tests [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([1d57525](https://github.com/TEHIK-EE/tedi-design-system/commit/1d57525cebef64e3eb14cfb40573ce998357b0fd))

### Features

- **vertical-spacing-item:** directive for adding vertical space to a single container [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([4113438](https://github.com/TEHIK-EE/tedi-design-system/commit/4113438aae18139612393ecd84ac392cdc2f7644))
- **vertical-spacing:** add status to stories [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([9042e51](https://github.com/TEHIK-EE/tedi-design-system/commit/9042e512dd93b4b9c78e824504bd58f54b98273a))
- **vertical-spacing:** add status to stories [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([142a365](https://github.com/TEHIK-EE/tedi-design-system/commit/142a365d4214626d199e02997061e4029adeece3))
- **vertical-spacing:** Directive base and first story [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([3e39231](https://github.com/TEHIK-EE/tedi-design-system/commit/3e392319326899554878f32a13f3d1014327ab6e))
- **vertical-spacing:** Directive base and first story [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([bee3d48](https://github.com/TEHIK-EE/tedi-design-system/commit/bee3d486460d37754e9a98457e0212784727acf4))
- **vertical-spacing:** fix styles [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([02015f2](https://github.com/TEHIK-EE/tedi-design-system/commit/02015f2a389b0ba76ffbafac103eca5ece17ac6f))
- **vertical-spacing:** refactor styles and add vertical-spacing directive styles [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([185d928](https://github.com/TEHIK-EE/tedi-design-system/commit/185d928c8a93ae51169d44aa30e9046df763e8af))
- **verticalSpacing:** Updated directive to use CSS to add margin [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([968c910](https://github.com/TEHIK-EE/tedi-design-system/commit/968c910c04b7a5e73465be10898d8515d862a7df))

* **feedback-text:** Community Angular feedback-text component [#654](https://github.com/TEHIK-EE/tedi-design-system/issues/654) ([#661](https://github.com/TEHIK-EE/tedi-design-system/issues/661)) ([e3dfd59](https://github.com/TEHIK-EE/tedi-design-system/commit/e3dfd5945ef337bbc1596565323d8fffb5663f24))

# [@tehik-ee/tedi-angular-v1.6.0-rc.3](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.2...angular-1.6.0-rc.3) (2025-04-08)

### Features

- **grid:** TEDI-Ready Angular Grid components [#564](https://github.com/TEHIK-EE/tedi-design-system/issues/564) ([#619](https://github.com/TEHIK-EE/tedi-design-system/issues/619)) ([9ee386d](https://github.com/TEHIK-EE/tedi-design-system/commit/9ee386dac06570935472661a7ac10d1883d66614)), closes [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587)

# [@tehik-ee/tedi-angular-v1.5.0](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.4.0...angular-1.5.0) (2025-03-27)

### Bug Fixes

- **angular components:** fix angular component imports, standalone, tests, ng-container [#585](https://github.com/TEHIK-EE/tedi-design-system/issues/585) ([#586](https://github.com/TEHIK-EE/tedi-design-system/issues/586)) ([50263b9](https://github.com/TEHIK-EE/tedi-design-system/commit/50263b9c0212530dbf646d56dd2abba47b45bb72))
- **angular-package:** package fixes [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) ([#600](https://github.com/TEHIK-EE/tedi-design-system/issues/600)) ([5c147d4](https://github.com/TEHIK-EE/tedi-design-system/commit/5c147d4239c84b1ac9fcd3fabf58a840dd67035d))
- **fonts:** rewrite fonts path to relative for storybook build [#523](https://github.com/TEHIK-EE/tedi-design-system/issues/523) ([#530](https://github.com/TEHIK-EE/tedi-design-system/issues/530)) ([04446b4](https://github.com/TEHIK-EE/tedi-design-system/commit/04446b42889cec61d6e29989dd2cb2e95c67745e))
- **typography:** TEDI-Ready Angular fix typo templates [#565](https://github.com/TEHIK-EE/tedi-design-system/issues/565) ([#567](https://github.com/TEHIK-EE/tedi-design-system/issues/567)) ([07ff9a5](https://github.com/TEHIK-EE/tedi-design-system/commit/07ff9a5fdcdecb0004e6363db86dde7d9ce354a6))

### Features

- **button:** Add button styles on anchor [#546](https://github.com/TEHIK-EE/tedi-design-system/issues/546) ([#551](https://github.com/TEHIK-EE/tedi-design-system/issues/551)) ([34183ac](https://github.com/TEHIK-EE/tedi-design-system/commit/34183ac401afef170e70bb9b3c21f9a549349487))
- **button:** Community button [#516](https://github.com/TEHIK-EE/tedi-design-system/issues/516) ([#527](https://github.com/TEHIK-EE/tedi-design-system/issues/527)) ([a39d4c9](https://github.com/TEHIK-EE/tedi-design-system/commit/a39d4c9375a3785de19f6942d0cfd9e6dcd70af5)), closes [#517](https://github.com/TEHIK-EE/tedi-design-system/issues/517)
- **icon:** TEDI-Ready Angular icon component [#544](https://github.com/TEHIK-EE/tedi-design-system/issues/544) ([#561](https://github.com/TEHIK-EE/tedi-design-system/issues/561)) ([cdb276b](https://github.com/TEHIK-EE/tedi-design-system/commit/cdb276be02484ac1c73128f9aef065cc0fa594ec)), closes [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507)
- **list:** TEDI-Ready Angular List component [#548](https://github.com/TEHIK-EE/tedi-design-system/issues/548) ([#573](https://github.com/TEHIK-EE/tedi-design-system/issues/573)) ([0651fb3](https://github.com/TEHIK-EE/tedi-design-system/commit/0651fb3607823ecd27cbbcb2b6bbd71b5d477d77))
- **spinner:** TEDI-Ready Angular spinner component [#555](https://github.com/TEHIK-EE/tedi-design-system/issues/555) ([#574](https://github.com/TEHIK-EE/tedi-design-system/issues/574)) ([e548eb4](https://github.com/TEHIK-EE/tedi-design-system/commit/e548eb4d44aeb3b2a4c5c9539ba2c13af6bf0caa))
- **typography:** TEDI-Ready Angular Typography components [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) ([#547](https://github.com/TEHIK-EE/tedi-design-system/issues/547)) ([9fa0afe](https://github.com/TEHIK-EE/tedi-design-system/commit/9fa0afec8da00713f45df58242cc9f4716c11564))

* **card:** Add communtity card docs [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([12a66f9](https://github.com/TEHIK-EE/tedi-design-system/commit/12a66f92f0fc8a5a53f97246c5106d1cc1ed499a))
* **card:** Change card folder structure [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([d6100bd](https://github.com/TEHIK-EE/tedi-design-system/commit/d6100bd416fe944fa88ee9a69acc1e9bb37f0efe))
* **card:** communtity card [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([b512a7c](https://github.com/TEHIK-EE/tedi-design-system/commit/b512a7ca209fff5b0d872f8ae44f1d4a2a5e3104))
* **card:** Enable card padding overrides, update stories [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([b621bb9](https://github.com/TEHIK-EE/tedi-design-system/commit/b621bb9953b1e569a7dcff1f59016ca127d79cff))
* **card:** Fix sass deprecation warnings [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([3f74637](https://github.com/TEHIK-EE/tedi-design-system/commit/3f7463716b83c76bdf0af83b4b3ed209b499595f))
* **card:** Fix story imports [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([5c66b93](https://github.com/TEHIK-EE/tedi-design-system/commit/5c66b939a456e2cd9567ff7efe99c3bd48d122a1))
* **card:** fix variables [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([955cef7](https://github.com/TEHIK-EE/tedi-design-system/commit/955cef7712d0fce55b46eb2b6dd86e27f372e618))
* **card:** Move card component to new folder [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([ed9d022](https://github.com/TEHIK-EE/tedi-design-system/commit/ed9d02231b958d39c1b85a87a5606cbbd442c687))
* **card:** Remove unecessary file [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([3d7ac85](https://github.com/TEHIK-EE/tedi-design-system/commit/3d7ac8507e96c490f4c7286245f94f54b2dbccf8))
* **card:** Remove unused import [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([7350421](https://github.com/TEHIK-EE/tedi-design-system/commit/73504219abb6205d3b8da38b6de920f4035dac71))
* **cards:** Update card story render functions to display HTML [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([4a7b8a2](https://github.com/TEHIK-EE/tedi-design-system/commit/4a7b8a26f3f0f4e9e0acb1cf83db0a1cf54619da))
* **card:** Update card stories [#579](https://github.com/TEHIK-EE/tedi-design-system/issues/579) ([89e1568](https://github.com/TEHIK-EE/tedi-design-system/commit/89e1568d3f9f307f649b60ee920d882e6b9725b5))
* **form-label:** Community Angular form label component [#637](https://github.com/TEHIK-EE/tedi-design-system/issues/637) ([#672](https://github.com/TEHIK-EE/tedi-design-system/issues/672)) ([18edd87](https://github.com/TEHIK-EE/tedi-design-system/commit/18edd875300af75ed1812b2f1a21e1483880a21f)), closes [#650](https://github.com/TEHIK-EE/tedi-design-system/issues/650)
* **link:** TEDI-Angular Community Link [#621](https://github.com/TEHIK-EE/tedi-design-system/issues/621) ([#653](https://github.com/TEHIK-EE/tedi-design-system/issues/653)) ([a62d394](https://github.com/TEHIK-EE/tedi-design-system/commit/a62d39491ca3f324bc512a49fa03c8f5ab444458))
* **select:** TEDI Select development [#333](https://github.com/TEHIK-EE/tedi-design-system/issues/333) ([#670](https://github.com/TEHIK-EE/tedi-design-system/issues/670)) ([7d1c768](https://github.com/TEHIK-EE/tedi-design-system/commit/7d1c7684e10b91baa2ca969d696e063f273da51f))

# [@tehik-ee/tedi-angular-v1.6.0-rc.2](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.6.0-rc.1...angular-1.6.0-rc.2) (2025-04-01)

### Bug Fixes

- **vertical-spacing:** Adding vertical spacing to public-api.ts [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([c449ae6](https://github.com/TEHIK-EE/tedi-design-system/commit/c449ae6aa0b1129690d4422c9345737240adb0de))
- **vertical-spacing:** fixing lint errors [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([c0d3b2d](https://github.com/TEHIK-EE/tedi-design-system/commit/c0d3b2db648911a9cda566eb473053418722e6ed))
- **vertical-spacing:** updating rem to em [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([125e12d](https://github.com/TEHIK-EE/tedi-design-system/commit/125e12de1c8f563e3351e042f9f528a5113db729))
- **vertical-spacing:** updating storybook path [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([a34b2c4](https://github.com/TEHIK-EE/tedi-design-system/commit/a34b2c41ae7d03830c5ba43f48f8a2c134c880ce))
- **vertical-spacing:** updating unit tests [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([1d57525](https://github.com/TEHIK-EE/tedi-design-system/commit/1d57525cebef64e3eb14cfb40573ce998357b0fd))

### Features

- **vertical-spacing-item:** directive for adding vertical space to a single container [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([4113438](https://github.com/TEHIK-EE/tedi-design-system/commit/4113438aae18139612393ecd84ac392cdc2f7644))
- **vertical-spacing:** add status to stories [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([9042e51](https://github.com/TEHIK-EE/tedi-design-system/commit/9042e512dd93b4b9c78e824504bd58f54b98273a))
- **vertical-spacing:** add status to stories [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([142a365](https://github.com/TEHIK-EE/tedi-design-system/commit/142a365d4214626d199e02997061e4029adeece3))
- **vertical-spacing:** Directive base and first story [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([3e39231](https://github.com/TEHIK-EE/tedi-design-system/commit/3e392319326899554878f32a13f3d1014327ab6e))
- **vertical-spacing:** Directive base and first story [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([bee3d48](https://github.com/TEHIK-EE/tedi-design-system/commit/bee3d486460d37754e9a98457e0212784727acf4))
- **vertical-spacing:** fix styles [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([02015f2](https://github.com/TEHIK-EE/tedi-design-system/commit/02015f2a389b0ba76ffbafac103eca5ece17ac6f))
- **vertical-spacing:** refactor styles and add vertical-spacing directive styles [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([185d928](https://github.com/TEHIK-EE/tedi-design-system/commit/185d928c8a93ae51169d44aa30e9046df763e8af))
- **verticalSpacing:** Updated directive to use CSS to add margin [#599](https://github.com/TEHIK-EE/tedi-design-system/issues/599) ([968c910](https://github.com/TEHIK-EE/tedi-design-system/commit/968c910c04b7a5e73465be10898d8515d862a7df))

# [@tehik-ee/tedi-angular-v1.6.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.5.0...angular-1.6.0-rc.1) (2025-03-28)

### Features

- **grid:** TEDI-Ready Angular Grid components [#564](https://github.com/TEHIK-EE/tedi-design-system/issues/564) ([#619](https://github.com/TEHIK-EE/tedi-design-system/issues/619)) ([9ee386d](https://github.com/TEHIK-EE/tedi-design-system/commit/9ee386dac06570935472661a7ac10d1883d66614)), closes [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587)

# [@tehik-ee/tedi-angular-v1.5.0](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.4.0...angular-1.5.0) (2025-03-27)

### Bug Fixes

- **angular components:** fix angular component imports, standalone, tests, ng-container [#585](https://github.com/TEHIK-EE/tedi-design-system/issues/585) ([#586](https://github.com/TEHIK-EE/tedi-design-system/issues/586)) ([50263b9](https://github.com/TEHIK-EE/tedi-design-system/commit/50263b9c0212530dbf646d56dd2abba47b45bb72))
- **angular-package:** package fixes [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) ([#600](https://github.com/TEHIK-EE/tedi-design-system/issues/600)) ([5c147d4](https://github.com/TEHIK-EE/tedi-design-system/commit/5c147d4239c84b1ac9fcd3fabf58a840dd67035d))
- **fonts:** rewrite fonts path to relative for storybook build [#523](https://github.com/TEHIK-EE/tedi-design-system/issues/523) ([#530](https://github.com/TEHIK-EE/tedi-design-system/issues/530)) ([04446b4](https://github.com/TEHIK-EE/tedi-design-system/commit/04446b42889cec61d6e29989dd2cb2e95c67745e))
- **typography:** TEDI-Ready Angular fix typo templates [#565](https://github.com/TEHIK-EE/tedi-design-system/issues/565) ([#567](https://github.com/TEHIK-EE/tedi-design-system/issues/567)) ([07ff9a5](https://github.com/TEHIK-EE/tedi-design-system/commit/07ff9a5fdcdecb0004e6363db86dde7d9ce354a6))

### Features

- **button:** Add button styles on anchor [#546](https://github.com/TEHIK-EE/tedi-design-system/issues/546) ([#551](https://github.com/TEHIK-EE/tedi-design-system/issues/551)) ([34183ac](https://github.com/TEHIK-EE/tedi-design-system/commit/34183ac401afef170e70bb9b3c21f9a549349487))
- **button:** Community button [#516](https://github.com/TEHIK-EE/tedi-design-system/issues/516) ([#527](https://github.com/TEHIK-EE/tedi-design-system/issues/527)) ([a39d4c9](https://github.com/TEHIK-EE/tedi-design-system/commit/a39d4c9375a3785de19f6942d0cfd9e6dcd70af5)), closes [#517](https://github.com/TEHIK-EE/tedi-design-system/issues/517)
- **icon:** TEDI-Ready Angular icon component [#544](https://github.com/TEHIK-EE/tedi-design-system/issues/544) ([#561](https://github.com/TEHIK-EE/tedi-design-system/issues/561)) ([cdb276b](https://github.com/TEHIK-EE/tedi-design-system/commit/cdb276be02484ac1c73128f9aef065cc0fa594ec)), closes [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507)
- **list:** TEDI-Ready Angular List component [#548](https://github.com/TEHIK-EE/tedi-design-system/issues/548) ([#573](https://github.com/TEHIK-EE/tedi-design-system/issues/573)) ([0651fb3](https://github.com/TEHIK-EE/tedi-design-system/commit/0651fb3607823ecd27cbbcb2b6bbd71b5d477d77))
- **spinner:** TEDI-Ready Angular spinner component [#555](https://github.com/TEHIK-EE/tedi-design-system/issues/555) ([#574](https://github.com/TEHIK-EE/tedi-design-system/issues/574)) ([e548eb4](https://github.com/TEHIK-EE/tedi-design-system/commit/e548eb4d44aeb3b2a4c5c9539ba2c13af6bf0caa))
- **typography:** TEDI-Ready Angular Typography components [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) ([#547](https://github.com/TEHIK-EE/tedi-design-system/issues/547)) ([9fa0afe](https://github.com/TEHIK-EE/tedi-design-system/commit/9fa0afec8da00713f45df58242cc9f4716c11564))

# [@tehik-ee/tedi-angular-v1.5.0-rc.9](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.5.0-rc.8...angular-1.5.0-rc.9) (2025-03-27)

### Bug Fixes

- **angular-package:** package fixes [#587](https://github.com/TEHIK-EE/tedi-design-system/issues/587) ([#600](https://github.com/TEHIK-EE/tedi-design-system/issues/600)) ([5c147d4](https://github.com/TEHIK-EE/tedi-design-system/commit/5c147d4239c84b1ac9fcd3fabf58a840dd67035d))

# [@tehik-ee/tedi-angular-v1.5.0-rc.8](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.5.0-rc.7...angular-1.5.0-rc.8) (2025-03-19)

### Bug Fixes

- **angular components:** fix angular component imports, standalone, tests, ng-container [#585](https://github.com/TEHIK-EE/tedi-design-system/issues/585) ([#586](https://github.com/TEHIK-EE/tedi-design-system/issues/586)) ([50263b9](https://github.com/TEHIK-EE/tedi-design-system/commit/50263b9c0212530dbf646d56dd2abba47b45bb72))

# [@tehik-ee/tedi-angular-v1.5.0-rc.7](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.5.0-rc.6...angular-1.5.0-rc.7) (2025-03-19)

### Features

- **spinner:** TEDI-Ready Angular spinner component [#555](https://github.com/TEHIK-EE/tedi-design-system/issues/555) ([#574](https://github.com/TEHIK-EE/tedi-design-system/issues/574)) ([e548eb4](https://github.com/TEHIK-EE/tedi-design-system/commit/e548eb4d44aeb3b2a4c5c9539ba2c13af6bf0caa))

# [@tehik-ee/tedi-angular-v1.5.0-rc.6](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.5.0-rc.5...angular-1.5.0-rc.6) (2025-03-18)

### Features

- **list:** TEDI-Ready Angular List component [#548](https://github.com/TEHIK-EE/tedi-design-system/issues/548) ([#573](https://github.com/TEHIK-EE/tedi-design-system/issues/573)) ([0651fb3](https://github.com/TEHIK-EE/tedi-design-system/commit/0651fb3607823ecd27cbbcb2b6bbd71b5d477d77))

# [@tehik-ee/tedi-angular-v1.5.0-rc.5](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.5.0-rc.4...angular-1.5.0-rc.5) (2025-03-17)

### Bug Fixes

- **typography:** TEDI-Ready Angular fix typo templates [#565](https://github.com/TEHIK-EE/tedi-design-system/issues/565) ([#567](https://github.com/TEHIK-EE/tedi-design-system/issues/567)) ([07ff9a5](https://github.com/TEHIK-EE/tedi-design-system/commit/07ff9a5fdcdecb0004e6363db86dde7d9ce354a6))

### Features

- **icon:** TEDI-Ready Angular icon component [#544](https://github.com/TEHIK-EE/tedi-design-system/issues/544) ([#561](https://github.com/TEHIK-EE/tedi-design-system/issues/561)) ([cdb276b](https://github.com/TEHIK-EE/tedi-design-system/commit/cdb276be02484ac1c73128f9aef065cc0fa594ec)), closes [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507)

# [@tehik-ee/tedi-angular-v1.5.0-rc.4](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.5.0-rc.3...angular-1.5.0-rc.4) (2025-03-14)

### Features

- **typography:** TEDI-Ready Angular Typography components [#507](https://github.com/TEHIK-EE/tedi-design-system/issues/507) ([#547](https://github.com/TEHIK-EE/tedi-design-system/issues/547)) ([9fa0afe](https://github.com/TEHIK-EE/tedi-design-system/commit/9fa0afec8da00713f45df58242cc9f4716c11564))

# [@tehik-ee/tedi-angular-v1.5.0-rc.3](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.5.0-rc.2...angular-1.5.0-rc.3) (2025-03-13)

### Features

- **button:** Add button styles on anchor [#546](https://github.com/TEHIK-EE/tedi-design-system/issues/546) ([#551](https://github.com/TEHIK-EE/tedi-design-system/issues/551)) ([34183ac](https://github.com/TEHIK-EE/tedi-design-system/commit/34183ac401afef170e70bb9b3c21f9a549349487))

# [@tehik-ee/tedi-angular-v1.5.0-rc.2](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.5.0-rc.1...angular-1.5.0-rc.2) (2025-03-03)

### Bug Fixes

- **fonts:** rewrite fonts path to relative for storybook build [#523](https://github.com/TEHIK-EE/tedi-design-system/issues/523) ([#530](https://github.com/TEHIK-EE/tedi-design-system/issues/530)) ([04446b4](https://github.com/TEHIK-EE/tedi-design-system/commit/04446b42889cec61d6e29989dd2cb2e95c67745e))

# [@tehik-ee/tedi-angular-v1.5.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.4.0...angular-1.5.0-rc.1) (2025-03-03)

### Features

- **button:** Community button [#516](https://github.com/TEHIK-EE/tedi-design-system/issues/516) ([#527](https://github.com/TEHIK-EE/tedi-design-system/issues/527)) ([a39d4c9](https://github.com/TEHIK-EE/tedi-design-system/commit/a39d4c9375a3785de19f6942d0cfd9e6dcd70af5)), closes [#517](https://github.com/TEHIK-EE/tedi-design-system/issues/517)

# [@tehik-ee/tedi-angular-v1.4.0](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.3.0...angular-1.4.0) (2025-02-27)

### Features

- **colors:** TEDI-Ready Angular development [#499](https://github.com/TEHIK-EE/tedi-design-system/issues/499) ([#506](https://github.com/TEHIK-EE/tedi-design-system/issues/506)) ([beb2c0c](https://github.com/TEHIK-EE/tedi-design-system/commit/beb2c0cf00fd694f3237f3880e734fd8203b6477))

# [@tehik-ee/tedi-angular-v1.4.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.3.0...angular-1.4.0-rc.1) (2025-02-26)

### Features

- **colors:** TEDI-Ready Angular development [#499](https://github.com/TEHIK-EE/tedi-design-system/issues/499) ([#506](https://github.com/TEHIK-EE/tedi-design-system/issues/506)) ([beb2c0c](https://github.com/TEHIK-EE/tedi-design-system/commit/beb2c0cf00fd694f3237f3880e734fd8203b6477))

# [@tehik-ee/tedi-angular-v1.3.0](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.2.0...angular-1.3.0) (2025-02-03)

### Bug Fixes

- **general:** Remove --dry-run flag from release script [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([8e2078a](https://github.com/TEHIK-EE/tedi-design-system/commit/8e2078ab5210f3ad32fcb6c01c292bcc74f02690))

### Features

- **general:** tedi-core, tedi-angular and tedi-react monorepo [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([#403](https://github.com/TEHIK-EE/tedi-design-system/issues/403)) ([95654aa](https://github.com/TEHIK-EE/tedi-design-system/commit/95654aa5bb4d26b925ac51e1968f248707acdc07)), closes [#339](https://github.com/TEHIK-EE/tedi-design-system/issues/339) [#339](https://github.com/TEHIK-EE/tedi-design-system/issues/339) [#398](https://github.com/TEHIK-EE/tedi-design-system/issues/398) [#399](https://github.com/TEHIK-EE/tedi-design-system/issues/399)

# [@tehik-ee/tedi-angular-v1.3.0-rc.1](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.2.0...angular-1.3.0-rc.1) (2025-01-14)

### Bug Fixes

- **general:** Remove --dry-run flag from release script [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([8e2078a](https://github.com/TEHIK-EE/tedi-design-system/commit/8e2078ab5210f3ad32fcb6c01c292bcc74f02690))

### Features

- **general:** tedi-core, tedi-angular and tedi-react monorepo [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([#403](https://github.com/TEHIK-EE/tedi-design-system/issues/403)) ([95654aa](https://github.com/TEHIK-EE/tedi-design-system/commit/95654aa5bb4d26b925ac51e1968f248707acdc07)), closes [#339](https://github.com/TEHIK-EE/tedi-design-system/issues/339) [#339](https://github.com/TEHIK-EE/tedi-design-system/issues/339) [#398](https://github.com/TEHIK-EE/tedi-design-system/issues/398) [#399](https://github.com/TEHIK-EE/tedi-design-system/issues/399)

# [@tehik-ee/tedi-angular-v1.2.0](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.1.0...angular-1.2.0) (2025-01-14)

### Features

- **angular:** update tedi-core version, remove workspaces [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([9162557](https://github.com/TEHIK-EE/tedi-design-system/commit/9162557602a1db35b6d8f1a19548f9e49c5edd84))

# [@tehik-ee/tedi-angular-v1.1.0](https://github.com/TEHIK-EE/tedi-design-system/compare/angular-1.0.0...angular-1.1.0) (2025-01-13)

### Features

- **general:** update react components scss imports [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([5b71d6e](https://github.com/TEHIK-EE/tedi-design-system/commit/5b71d6e22c8468bff310b0481a770fd3507183ab))

# @tehik-ee/tedi-angular-v1.0.0 (2025-01-13)

### Features

- **angular:** Added new CICD workflow logic to build angular library along with react library [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([83962a2](https://github.com/TEHIK-EE/tedi-design-system/commit/83962a27a3b898a04600fd78900b503b00f53efc))
- **angular:** angular lint fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([8dfb267](https://github.com/TEHIK-EE/tedi-design-system/commit/8dfb267e4053564d275c83db89a6490877359e15))
- **angular:** angular scripts cleanup [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([63e321e](https://github.com/TEHIK-EE/tedi-design-system/commit/63e321e24f6b9a2737a8850222206095e9a7652d))
- **angular:** Cleanup [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([261cc22](https://github.com/TEHIK-EE/tedi-design-system/commit/261cc22bd387c9b3a07f8d5b94926a1c67ca4086))
- **angular:** css import/use fix, sb build fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([6edb013](https://github.com/TEHIK-EE/tedi-design-system/commit/6edb013ceff463285596138ec103a138bbf6078e))
- **angular:** eslint fixes [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([0185f57](https://github.com/TEHIK-EE/tedi-design-system/commit/0185f57ebd2ec046baea929f21bbbb3954994750))
- **angular:** npm ci fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([851228e](https://github.com/TEHIK-EE/tedi-design-system/commit/851228eb8ed7efa7b4901ef343e76a4ad5a2e4aa))
- **angular:** root package.json lint fix ([fd9b73b](https://github.com/TEHIK-EE/tedi-design-system/commit/fd9b73b011993bfc4b070d92b7042707d7a6f636))
- **angular:** Update angular package.lock [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([6799c54](https://github.com/TEHIK-EE/tedi-design-system/commit/6799c5475e6075f584b590de5b8a7372afe7fcd8))
- **angular:** update package.lock files [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([01980b7](https://github.com/TEHIK-EE/tedi-design-system/commit/01980b7d43815ea6dd17d7566e08584b513549bf))
- **general:** angular components build, styles fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([49a66e6](https://github.com/TEHIK-EE/tedi-design-system/commit/49a66e6d1089e3c03bf62753ff4324c0864933ba))
- **general:** angular package build [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([4778a57](https://github.com/TEHIK-EE/tedi-design-system/commit/4778a5767a96f70c8fe56b589d884ec5692c2b43))
- **general:** Angular setup [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([2b3151e](https://github.com/TEHIK-EE/tedi-design-system/commit/2b3151ef6df3d26216a15a7be2be462682020733))
- **general:** angular storybook styles [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([a5afb00](https://github.com/TEHIK-EE/tedi-design-system/commit/a5afb00312f3e66f9fc703e2924e6a6e764b67f2))
- **general:** cleanup [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([c0e199c](https://github.com/TEHIK-EE/tedi-design-system/commit/c0e199cf95ae85251c9005d5e226fc263b60b5de))
- **general:** Core styles package [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([2bd0093](https://github.com/TEHIK-EE/tedi-design-system/commit/2bd009380e2e86bf74ebc65f7bddbf338f1a77af))
- **general:** lint/test fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([f584547](https://github.com/TEHIK-EE/tedi-design-system/commit/f584547d8c6ba6d378552ebba1ede88f022c8cba))
- **general:** lint/test for angular [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([ebd3790](https://github.com/TEHIK-EE/tedi-design-system/commit/ebd3790fa366b4f9f057150cf9bd800124e66340))
- **general:** Monorepo changes [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([94f453d](https://github.com/TEHIK-EE/tedi-design-system/commit/94f453d8ce081b6867b9b833c048050b34c64549))
- **general:** package install fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([5264084](https://github.com/TEHIK-EE/tedi-design-system/commit/5264084fa038bda1e11277256a5fdbaeff404ecd))
- **general:** react package build fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([86b87e8](https://github.com/TEHIK-EE/tedi-design-system/commit/86b87e8eca0648881a28c4cd825f769c80ddc464))

# @tehik-ee/tedi-angular-v1.0.0 (2025-01-13)

### Features

- **angular:** Added new CICD workflow logic to build angular library along with react library [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([83962a2](https://github.com/TEHIK-EE/tedi-design-system/commit/83962a27a3b898a04600fd78900b503b00f53efc))
- **angular:** angular lint fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([8dfb267](https://github.com/TEHIK-EE/tedi-design-system/commit/8dfb267e4053564d275c83db89a6490877359e15))
- **angular:** angular scripts cleanup [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([63e321e](https://github.com/TEHIK-EE/tedi-design-system/commit/63e321e24f6b9a2737a8850222206095e9a7652d))
- **angular:** Cleanup [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([261cc22](https://github.com/TEHIK-EE/tedi-design-system/commit/261cc22bd387c9b3a07f8d5b94926a1c67ca4086))
- **angular:** css import/use fix, sb build fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([6edb013](https://github.com/TEHIK-EE/tedi-design-system/commit/6edb013ceff463285596138ec103a138bbf6078e))
- **angular:** eslint fixes [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([0185f57](https://github.com/TEHIK-EE/tedi-design-system/commit/0185f57ebd2ec046baea929f21bbbb3954994750))
- **angular:** npm ci fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([851228e](https://github.com/TEHIK-EE/tedi-design-system/commit/851228eb8ed7efa7b4901ef343e76a4ad5a2e4aa))
- **angular:** root package.json lint fix ([fd9b73b](https://github.com/TEHIK-EE/tedi-design-system/commit/fd9b73b011993bfc4b070d92b7042707d7a6f636))
- **angular:** Update angular package.lock [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([6799c54](https://github.com/TEHIK-EE/tedi-design-system/commit/6799c5475e6075f584b590de5b8a7372afe7fcd8))
- **angular:** update package.lock files [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([01980b7](https://github.com/TEHIK-EE/tedi-design-system/commit/01980b7d43815ea6dd17d7566e08584b513549bf))
- **general:** angular components build, styles fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([49a66e6](https://github.com/TEHIK-EE/tedi-design-system/commit/49a66e6d1089e3c03bf62753ff4324c0864933ba))
- **general:** angular package build [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([4778a57](https://github.com/TEHIK-EE/tedi-design-system/commit/4778a5767a96f70c8fe56b589d884ec5692c2b43))
- **general:** Angular setup [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([2b3151e](https://github.com/TEHIK-EE/tedi-design-system/commit/2b3151ef6df3d26216a15a7be2be462682020733))
- **general:** angular storybook styles [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([a5afb00](https://github.com/TEHIK-EE/tedi-design-system/commit/a5afb00312f3e66f9fc703e2924e6a6e764b67f2))
- **general:** cleanup [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([c0e199c](https://github.com/TEHIK-EE/tedi-design-system/commit/c0e199cf95ae85251c9005d5e226fc263b60b5de))
- **general:** Core styles package [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([2bd0093](https://github.com/TEHIK-EE/tedi-design-system/commit/2bd009380e2e86bf74ebc65f7bddbf338f1a77af))
- **general:** lint/test fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([f584547](https://github.com/TEHIK-EE/tedi-design-system/commit/f584547d8c6ba6d378552ebba1ede88f022c8cba))
- **general:** lint/test for angular [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([ebd3790](https://github.com/TEHIK-EE/tedi-design-system/commit/ebd3790fa366b4f9f057150cf9bd800124e66340))
- **general:** Monorepo changes [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([94f453d](https://github.com/TEHIK-EE/tedi-design-system/commit/94f453d8ce081b6867b9b833c048050b34c64549))
- **general:** package install fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([5264084](https://github.com/TEHIK-EE/tedi-design-system/commit/5264084fa038bda1e11277256a5fdbaeff404ecd))
- **general:** react package build fix [#330](https://github.com/TEHIK-EE/tedi-design-system/issues/330) ([86b87e8](https://github.com/TEHIK-EE/tedi-design-system/commit/86b87e8eca0648881a28c4cd825f769c80ddc464))
