import { createElement, useEffect, useState } from 'react';
import { Select } from 'storybook/internal/components';
import { addons, types } from 'storybook/manager-api';
import { themes } from 'storybook/theming';

// Storybook inlines the `STORYBOOK_*` variables into the manager bundle.
declare const process: { env: { STORYBOOK_DOCS_VERSION?: string } };

interface DocumentationVersion {
  version: string;
  title: string;
  aliases: string[];
}

const overriddenThemes = {
  dark: {
    ...themes.dark,
    appContentBg: '#333333',
    barBg: '#202020',
    brandImage:
      'https://s3.amazonaws.com/creators-upfluence-com-assets/assets/images/upf-logo-white-e708bc155baf08f397439dcdbd3a2b5b.svg',
    brandUrl: '/',
    brandTarget: '_self'
  }
};

// storybook.upfluence.co serves a folder per minor (`/v5.2/`) and per labelled PR (`/pr-preview/pr-812/`), listed by
// `/versions.json`. Without that file (`storybook dev`, a local build), the switcher stays hidden.
function VersionSwitcher() {
  const [versions, setVersions] = useState<DocumentationVersion[]>([]);

  useEffect(() => {
    fetch('/versions.json')
      .then((response) => (response.ok ? response.json() : []))
      .then((list: DocumentationVersion[]) => setVersions(Array.isArray(list) ? list : []))
      .catch(() => setVersions([]));
  }, []);

  if (!versions.length) return null;

  const folder = /^\/(v\d+\.\d+)\//.exec(window.location.pathname)?.[1];
  const preview = folder ? [] : [{ value: '', title: process.env.STORYBOOK_DOCS_VERSION ?? 'Preview' }];

  return createElement(Select, {
    ariaLabel: 'Version',
    tooltip: 'Storybook version',
    options: [
      ...preview,
      ...versions.map(({ version, title, aliases }) => ({ value: version, title: [title, ...aliases].join(' · ') }))
    ],
    defaultOptions: folder ?? '',
    onSelect: (version) => {
      if (version && version !== folder) window.location.assign(`/${version}/${window.location.search}`);
    }
  });
}

addons.setConfig({
  theme: overriddenThemes.dark
});

addons.register('upfluence/docs-version', () => {
  addons.add('upfluence/docs-version/switcher', {
    type: types.TOOL,
    title: 'Version',
    render: () => createElement(VersionSwitcher)
  });
});
