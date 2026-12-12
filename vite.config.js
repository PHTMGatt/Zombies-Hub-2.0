import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The scripts and styles the start page needs, and those of every page loaded on demand, by chunk name. The offline
// worker (public/sw.js) saves a new version's files from this list before it lets go of the copy it has.
const offlineFiles = {
  name: 'offline-files',
  enforce: 'post',
  generateBundle(_options, bundle) {
    const filesOf = (fileName, seen = new Set()) => {
      const chunk = bundle[fileName];
      if (chunk?.type !== 'chunk' || seen.has('/' + fileName)) return seen;
      seen.add('/' + fileName);
      chunk.viteMetadata.importedCss.forEach((css) => seen.add('/' + css));
      chunk.imports.forEach((name) => filesOf(name, seen));
      return seen;
    };
    const chunks = Object.values(bundle).filter((file) => file.type === 'chunk');
    const start = [...filesOf(chunks.find((chunk) => chunk.isEntry).fileName)];
    const pages = Object.fromEntries(chunks.filter((chunk) => chunk.isDynamicEntry)
      .map((chunk) => [chunk.name, [...filesOf(chunk.fileName)].filter((file) => !start.includes(file))]));
    this.emitFile({ type: 'asset', fileName: 'offline-files.json', source: JSON.stringify({ start, pages }) });
  },
};

export default defineConfig({
  plugins: [react(), offlineFiles],
});
