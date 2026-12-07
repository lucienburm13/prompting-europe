# Shared navigation — external applications

Use this in Lovable above the existing app header:

```html
<div data-prompting-europe-header data-active="news"></div>
<script src="https://prompting-europe.sites.deploybase.eu/assets/shared/embed.js?v=4" defer></script>
```

For React, mount the div at the root and append the script in a useEffect after the div exists, guarding against repeated scripts. Remove only the previous Startup Events/News switcher; retain all app features. Set the containing element sticky at top with z-index 100, or keep it in normal flow if the app manages a sticky header. Add "A Prompting Europe Initiative" below European Startup Ecosystem News. Check at 375px and 1440px. If external scripts are blocked, use the markup and CSS in header-template.html and header.css locally. Do not duplicate the navigation.
