class StorePage {
    get storeButton() { return $('~store_button'); }
    get recommendedStore() { return $('~recommended_funcashword'); }
    get followButton() { return $('~follow_funcashword'); }
    get followedStoreLink() { return $('~followed_funcashword'); }
    get appsTab() { return $('~apps_tab'); }
    get followingTab() { return $('~following_tab'); }
    get followersTab() { return $('~followers_tab'); }
    get latestAppsList() { return $('~latest_apps'); }
    get topAppsList() { return $('~top_apps'); }
    get commentsSection() { return $('~comments_section'); }
    get applicationMenu() { return $('~application_menu'); }
    get latestReviewMenu() { return $('~latest_review_menu'); }

    async navigateToStore() {
        await this.storeButton.click();
    }
    async followStore() {
        await this.followButton.click();
    }
    async openFollowedStore() {
        await this.followedStoreLink.click();
    }
    async openApplicationMenu() {
        await this.applicationMenu.click();
    }
    async openLatestReviewMenu() {
        await this.latestReviewMenu.click();
    }
}

module.exports = new StorePage();