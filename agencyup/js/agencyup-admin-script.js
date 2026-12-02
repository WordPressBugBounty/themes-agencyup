( function( $ ){
  $( document ).ready( function(){
    $( '.agencyup-btn-get-started.load' ).on( 'click', function( e ) {
      e.preventDefault();
      var $btn = $( this );
      var originalText = $btn.text();
      $btn.html( 'Processing.. Please wait' ).addClass( 'updating-message' );
      $.post(agencyup_ajax_object.ajax_url, { 'action' : 'install_act_plugin', 'nonce' : agencyup_ajax_object.nonce }, function( response ){
          location.href = 'customize.php?agencyup_notice=dismiss-get-started';
      } ).fail( function() {
          $btn.text( originalText ).removeClass( 'updating-message' );
      } );
    } );
  } );

  $( document ).on( 'click', '.notice-get-started-class .notice-dismiss', function () {
    // Read the "data-notice" information to track which notice
    // is being dismissed and send it via AJAX
    var type = $( this ).closest( '.notice-get-started-class' ).data( 'notice' );
    // Make an AJAX call
    $.ajax( agencyup_ajax_object.ajax_url,
      {
        type: 'POST',
        data: {
          action: 'agencyup_dismissed_notice_handler',
          type: type,
          nonce: agencyup_ajax_object.nonce,
        }
      } );
  } );
}( jQuery ) )
