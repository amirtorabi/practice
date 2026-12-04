'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">practice documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search">
    <input type="text" placeholder="Type to search">
    <button type="button"
        class="search-input-clear"
        aria-label="Clear search"
        data-search-input-clear>&times;</button>
</div>
` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                                <li class="link">
                                    <a href="overview.html" data-type="chapter-link">
                                        <span class="icon ion-ios-keypad"></span>Overview
                                    </a>
                                </li>

                            <li class="link">
                                <a href="index.html" data-type="chapter-link">
                                    <span class="icon ion-ios-paper"></span>
                                        README
                                </a>
                            </li>
                                <li class="link">
                                    <a href="architecture.html" data-type="chapter-link">
                                        <span class="icon ion-ios-git-branch"></span>Architecture
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>

                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AppModule-ae4c1760f267c15c43db01c728df17e2f1e298b6ac14f47039db133d202c953b97a84716091978a498f30c0e0731173d537b00256261d0b4f7fea88dd77416e0"' : 'data-bs-target="#xs-controllers-links-module-AppModule-ae4c1760f267c15c43db01c728df17e2f1e298b6ac14f47039db133d202c953b97a84716091978a498f30c0e0731173d537b00256261d0b4f7fea88dd77416e0"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AppModule-ae4c1760f267c15c43db01c728df17e2f1e298b6ac14f47039db133d202c953b97a84716091978a498f30c0e0731173d537b00256261d0b4f7fea88dd77416e0"' :
                                            'id="xs-controllers-links-module-AppModule-ae4c1760f267c15c43db01c728df17e2f1e298b6ac14f47039db133d202c953b97a84716091978a498f30c0e0731173d537b00256261d0b4f7fea88dd77416e0"' }>
                                            <li class="link">
                                                <a href="controllers/AppController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-ae4c1760f267c15c43db01c728df17e2f1e298b6ac14f47039db133d202c953b97a84716091978a498f30c0e0731173d537b00256261d0b4f7fea88dd77416e0"' : 'data-bs-target="#xs-injectables-links-module-AppModule-ae4c1760f267c15c43db01c728df17e2f1e298b6ac14f47039db133d202c953b97a84716091978a498f30c0e0731173d537b00256261d0b4f7fea88dd77416e0"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-ae4c1760f267c15c43db01c728df17e2f1e298b6ac14f47039db133d202c953b97a84716091978a498f30c0e0731173d537b00256261d0b4f7fea88dd77416e0"' :
                                        'id="xs-injectables-links-module-AppModule-ae4c1760f267c15c43db01c728df17e2f1e298b6ac14f47039db133d202c953b97a84716091978a498f30c0e0731173d537b00256261d0b4f7fea88dd77416e0"' }>
                                        <li class="link">
                                            <a href="injectables/AppService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AuthModule.html" data-type="entity-link" >AuthModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AuthModule-6f25ec526494a486b14d7b80288198f421cd3f283912224f0b1309df0fc8ee65f9e96770dbbfa01d22da6ee1fbf73a47f89cda6c3318ee9dfe9caa7c2e1085b8"' : 'data-bs-target="#xs-controllers-links-module-AuthModule-6f25ec526494a486b14d7b80288198f421cd3f283912224f0b1309df0fc8ee65f9e96770dbbfa01d22da6ee1fbf73a47f89cda6c3318ee9dfe9caa7c2e1085b8"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AuthModule-6f25ec526494a486b14d7b80288198f421cd3f283912224f0b1309df0fc8ee65f9e96770dbbfa01d22da6ee1fbf73a47f89cda6c3318ee9dfe9caa7c2e1085b8"' :
                                            'id="xs-controllers-links-module-AuthModule-6f25ec526494a486b14d7b80288198f421cd3f283912224f0b1309df0fc8ee65f9e96770dbbfa01d22da6ee1fbf73a47f89cda6c3318ee9dfe9caa7c2e1085b8"' }>
                                            <li class="link">
                                                <a href="controllers/AuthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AuthModule-6f25ec526494a486b14d7b80288198f421cd3f283912224f0b1309df0fc8ee65f9e96770dbbfa01d22da6ee1fbf73a47f89cda6c3318ee9dfe9caa7c2e1085b8"' : 'data-bs-target="#xs-injectables-links-module-AuthModule-6f25ec526494a486b14d7b80288198f421cd3f283912224f0b1309df0fc8ee65f9e96770dbbfa01d22da6ee1fbf73a47f89cda6c3318ee9dfe9caa7c2e1085b8"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AuthModule-6f25ec526494a486b14d7b80288198f421cd3f283912224f0b1309df0fc8ee65f9e96770dbbfa01d22da6ee1fbf73a47f89cda6c3318ee9dfe9caa7c2e1085b8"' :
                                        'id="xs-injectables-links-module-AuthModule-6f25ec526494a486b14d7b80288198f421cd3f283912224f0b1309df0fc8ee65f9e96770dbbfa01d22da6ee1fbf73a47f89cda6c3318ee9dfe9caa7c2e1085b8"' }>
                                        <li class="link">
                                            <a href="injectables/AuthService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/PostsModule.html" data-type="entity-link" >PostsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-PostsModule-9e784a38b3a9a2e99862a5fc897df7126ff6eb658c170a6e4bddb416e6fc6370dffd026f22c83612e68ef6354cfac2a618d202bad5a2cd99d8e045dc11ecddf4"' : 'data-bs-target="#xs-controllers-links-module-PostsModule-9e784a38b3a9a2e99862a5fc897df7126ff6eb658c170a6e4bddb416e6fc6370dffd026f22c83612e68ef6354cfac2a618d202bad5a2cd99d8e045dc11ecddf4"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-PostsModule-9e784a38b3a9a2e99862a5fc897df7126ff6eb658c170a6e4bddb416e6fc6370dffd026f22c83612e68ef6354cfac2a618d202bad5a2cd99d8e045dc11ecddf4"' :
                                            'id="xs-controllers-links-module-PostsModule-9e784a38b3a9a2e99862a5fc897df7126ff6eb658c170a6e4bddb416e6fc6370dffd026f22c83612e68ef6354cfac2a618d202bad5a2cd99d8e045dc11ecddf4"' }>
                                            <li class="link">
                                                <a href="controllers/PostsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-PostsModule-9e784a38b3a9a2e99862a5fc897df7126ff6eb658c170a6e4bddb416e6fc6370dffd026f22c83612e68ef6354cfac2a618d202bad5a2cd99d8e045dc11ecddf4"' : 'data-bs-target="#xs-injectables-links-module-PostsModule-9e784a38b3a9a2e99862a5fc897df7126ff6eb658c170a6e4bddb416e6fc6370dffd026f22c83612e68ef6354cfac2a618d202bad5a2cd99d8e045dc11ecddf4"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-PostsModule-9e784a38b3a9a2e99862a5fc897df7126ff6eb658c170a6e4bddb416e6fc6370dffd026f22c83612e68ef6354cfac2a618d202bad5a2cd99d8e045dc11ecddf4"' :
                                        'id="xs-injectables-links-module-PostsModule-9e784a38b3a9a2e99862a5fc897df7126ff6eb658c170a6e4bddb416e6fc6370dffd026f22c83612e68ef6354cfac2a618d202bad5a2cd99d8e045dc11ecddf4"' }>
                                        <li class="link">
                                            <a href="injectables/PostsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UsersModule.html" data-type="entity-link" >UsersModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UsersModule-9559f5c08e589d4638bb57b0857ad968b8030d58976a4f7cbecf569f6cf12a6927b06a25e8dfa4a2911aff46fb881697a63f869a8f960deb55d87ffd936b04dc"' : 'data-bs-target="#xs-controllers-links-module-UsersModule-9559f5c08e589d4638bb57b0857ad968b8030d58976a4f7cbecf569f6cf12a6927b06a25e8dfa4a2911aff46fb881697a63f869a8f960deb55d87ffd936b04dc"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UsersModule-9559f5c08e589d4638bb57b0857ad968b8030d58976a4f7cbecf569f6cf12a6927b06a25e8dfa4a2911aff46fb881697a63f869a8f960deb55d87ffd936b04dc"' :
                                            'id="xs-controllers-links-module-UsersModule-9559f5c08e589d4638bb57b0857ad968b8030d58976a4f7cbecf569f6cf12a6927b06a25e8dfa4a2911aff46fb881697a63f869a8f960deb55d87ffd936b04dc"' }>
                                            <li class="link">
                                                <a href="controllers/UsersController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UsersModule-9559f5c08e589d4638bb57b0857ad968b8030d58976a4f7cbecf569f6cf12a6927b06a25e8dfa4a2911aff46fb881697a63f869a8f960deb55d87ffd936b04dc"' : 'data-bs-target="#xs-injectables-links-module-UsersModule-9559f5c08e589d4638bb57b0857ad968b8030d58976a4f7cbecf569f6cf12a6927b06a25e8dfa4a2911aff46fb881697a63f869a8f960deb55d87ffd936b04dc"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UsersModule-9559f5c08e589d4638bb57b0857ad968b8030d58976a4f7cbecf569f6cf12a6927b06a25e8dfa4a2911aff46fb881697a63f869a8f960deb55d87ffd936b04dc"' :
                                        'id="xs-injectables-links-module-UsersModule-9559f5c08e589d4638bb57b0857ad968b8030d58976a4f7cbecf569f6cf12a6927b06a25e8dfa4a2911aff46fb881697a63f869a8f960deb55d87ffd936b04dc"' }>
                                        <li class="link">
                                            <a href="injectables/UsersService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#controllers-links"' :
                                'data-bs-target="#xs-controllers-links"' }>
                                <span class="icon ion-md-swap"></span>
                                <span>Controllers</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="controllers-links"' : 'id="xs-controllers-links"' }>
                                <li class="link">
                                    <a href="controllers/AppController.html" data-type="entity-link" >AppController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/AuthController.html" data-type="entity-link" >AuthController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/PostsController.html" data-type="entity-link" >PostsController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/UsersController.html" data-type="entity-link" >UsersController</a>
                                </li>
                            </ul>
                        </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#entities-links"' :
                                'data-bs-target="#xs-entities-links"' }>
                                <span class="icon ion-ios-apps"></span>
                                <span>Entities</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="entities-links"' : 'id="xs-entities-links"' }>
                                <li class="link">
                                    <a href="entities/User.html" data-type="entity-link" >User</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/CreatePostDto.html" data-type="entity-link" >CreatePostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatePostMetaOptoinsDto.html" data-type="entity-link" >CreatePostMetaOptoinsDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/FindUsersDto.html" data-type="entity-link" >FindUsersDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PatchPostDto.html" data-type="entity-link" >PatchPostDto</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/AppService.html" data-type="entity-link" >AppService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthService.html" data-type="entity-link" >AuthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PostsService.html" data-type="entity-link" >PostsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UsersService.html" data-type="entity-link" >UsersService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});
