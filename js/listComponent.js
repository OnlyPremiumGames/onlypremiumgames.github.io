function listComponent(dataUrl, idField = 'id') {
    return {
        items: [],
        search: '',
        count: 15,
        itemId: null,
        allItems: [],
        applyHash() {
            const match = window.location.hash.match(/^#\/(\d+)/);
            this.itemId = match ? match[1] : null;
        },
        async init() {
            this.applyHash();
            window.addEventListener('hashchange', this.applyHash.bind(this));
            const data = await (await fetch(dataUrl, { cache: 'no-store' })).json();
            this.items = data;
            this.allItems = data;
        },
        get filteredItems() {
            let filtered = this.items;
            if (this.itemId) {
                filtered = filtered.filter(item => String(item[idField]) === this.itemId);
            }
            if (this.search) {
                filtered = filtered.filter(item => item.title.toLowerCase().includes(this.search.toLowerCase()));
            }
            return filtered.slice(0, this.count);
        },
        get showMore() {
            if (this.itemId) return true;
            let filtered = this.items;
            if (this.search) {
                filtered = filtered.filter(item => item.title.toLowerCase().includes(this.search.toLowerCase()));
            }
            return filtered.length > this.count;
        },
        resetCount() {
            this.count = 15;
        },
        showAllItems() {
            if (this.itemId) {
                this.itemId = null;
                this.items = this.allItems;
                this.count = 15;
                window.location.hash = '';
            } else {
                this.count += 15;
            }
        }
    }
}