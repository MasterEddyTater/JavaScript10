$(document).ready(function() {
    var item_count = 0;
    var delete_button = `<span class="del">Remove</span>`;
    $('.add').click(function() { 
        var itemName = $(this).attr('name');
        var itemID = $(this).attr('id');
        item_count ++;
        if (item_count > 0) {
            $("#empty").hide();
        }
        var cartLink = "<li class='cartItem' name='" + itemID + "'>" + itemName + " <span class='del'>Remove</span></li>";
        $('#cart').append(cartLink);
        $(this).hide();
    });
    $("#cart").on("click", ".del", function() {
        var parent_li = $(this).closest("li");
        var itemID = parent_li.attr("name");
        parent_li.remove();
        item_count--;
        if (item_count == 0) {
            $("#empty").show();
        }
        $("#" + itemID).show();
    });
    $(".rating img").click(function() {
        $(this).parent().find("img").attr("src", "staroff.gif");
        $(this).attr("src", "staron.gif");
        $(this).prevAll("img").attr("src", "staron.gif");
    });
});