$(document).on('click', '.sidebar-link-item.has-submenu', function() {
    if($(this).hasClass('active')) {
        $(this).removeClass('active');
        $(this).find('.sidebar-link-item-submenu-holder').slideUp(300);
    } else {
        $('.sidebar-link-item.has-submenu').removeClass('active');
        $('.sidebar-link-item-submenu-holder').slideUp(300);
        $(this).addClass('active');
        $(this).find('.sidebar-link-item-submenu-holder').slideDown(300);
    }
});
function textareaautosize(){
    var textareaelem = $('.textareaautoresize');
    textareaelem.each(function(){
        $(this).attr('rows',1);
        resize($(this));
    });    
    textareaelem.on('input', function(){
        resize($(this));
    });    
    function resize ($text) {
        $text.css('height', '30px');
        $text.css('height', $text[0].scrollHeight+'px');
    }
}  
textareaautosize()