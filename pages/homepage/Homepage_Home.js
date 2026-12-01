// _element.PageToolbar.option("items[1].text", 'Home');
// _element.PageToolbar.option("items[2].visible", false);
_main.arrVarGlobal._ParentPageContains = "/pages/homepage/Homepage_Home.html";

// ===============================================================================================
$(document).ready(async function () {

    $("#HomePagesMain").dxScrollView({
        scrollByContent: true,
        scrollByThumb: true,
        useNative: false,
        showScrollbar: 'onHover',
        onReachBottom: false,
    }).dxScrollView('instance');


    // ===============================================================================================
    $('#NavbarLayout02').dxTabs({
        dataSource: _main.navigator.linkedInfo,
        hoverStateEnabled: true,
        focusStateEnabled: false,
        selectionMode: 'none',
        activeStateEnabled: false,
        scrollByContent: true,
        scrollingEnabled: true,
        showNavButtons: true,
        selectedIndex: -1,
        onItemClick(e) { //itemData, itemIndex, itemElement
            window.open(e.itemData.loadpage, '_blank');
        },
    }).dxTabs('instance');

});