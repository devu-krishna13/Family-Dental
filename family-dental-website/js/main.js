/* Starts every interactive part: <div data-component="Name" data-topic="..."> */
document.querySelectorAll('[data-component]').forEach(function (el) {
  var props = Object.assign({}, el.dataset), C = Site.components[props.component];
  delete props.component;
  if (C) htmPreact.render(htmPreact.h(C, props), el);
});
