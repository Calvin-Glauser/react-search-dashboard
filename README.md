# Day 6 – Search Dashboard

Type a topic to filter the list. The app displays the query and updates the browser tab title.

Run `npm install` and then `npm run dev`.

## Reflection

1. An event handler runs in response to an action, such as typing. An effect synchronizes something outside React after a render.
2. Use an effect when React state needs to stay in sync with an external system, such as the browser title.
3. Calculate filtered lists during render. Handle actions that happen only on clicks or form submissions in event handlers.
4. The dependency array tells React which values to compare when deciding whether to rerun the effect.
5. Cleanup reverses the previous effect. This app restores the previous document title when the effect is replaced or the component unmounts.
