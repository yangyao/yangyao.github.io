'use strict';

const nunjucks = require('nunjucks');

const environment = new nunjucks.Environment(new nunjucks.FileSystemLoader(), {
  autoescape: false
});

environment.addFilter('toArray', collection => collection.toArray());
environment.addFilter('jsonForScript', value => JSON.stringify(value).replace(/</g, '\\u003c'));

function render(data, locals) {
  return render.compile(data)(locals);
}

render.compile = ({ text, path }) => {
  const template = nunjucks.compile(text, environment, path);
  return locals => template.render(locals);
};

hexo.extend.renderer.register('njk', 'html', render, true);
