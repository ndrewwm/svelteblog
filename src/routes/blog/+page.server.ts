const posts = import.meta.glob(['#lib/posts/**/*.md', '#routes/blog/post/**/*.md'], {
	query: '?metadata',
	import: 'metadata',
	eager: true
});

export function load() {
	return { 
		posts: Object.entries(posts).map(([path, metadata]) => ({
			slug: path.replace('/+page.md', '').split('/').at(-1),
			...metadata,
		})),
	};
}
