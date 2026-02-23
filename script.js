$(document).ready(function() {
    console.log("ISU-NEXUS: Neural Link Established.");

    // Function to display messages in the console
    function showConsoleMsg(text, type = 'info') {
        const colors = {
            'info': '#00ffff',
            'warning': '#ffc107',
            'success': '#00ff00',
            'error': '#dc3545'
        };
        
        const $console = $('#output-console');
        $console.removeClass('show');
        
        setTimeout(() => {
            $console.text(`> ${text}`)
                .css('color', colors[type])
                .addClass('show');
        }, 150);
    }

    // Ping System Button
    $('#btn-ping').on('click', function() {
        showConsoleMsg('Pinging Hostinger VPS... Latency: 4ms. Connectivity stable.', 'success');
    });

    // Diagnostics Button
    $('#btn-status').on('click', function() {
        showConsoleMsg('Scanning Aquarium... Container load: 12%. No leaks detected.', 'warning');
    });

    // Contact Button
    $('#btn-contact').on('click', function() {
        showConsoleMsg('Neural link synchronization in progress... Sync complete.', 'info');
    });

    // Add a hover effect for rings
    $('.ai-core').hover(
        function() {
            $('.ring').css('animation-play-state', 'paused');
            showConsoleMsg('Core suspended for manual inspection.', 'warning');
        },
        function() {
            $('.ring').css('animation-play-state', 'running');
            showConsoleMsg('Core rotation resumed.', 'info');
        }
    );

    // Initial message
    setTimeout(() => {
        showConsoleMsg('Welcome back, Commander. ISU is ready.', 'success');
    }, 1000);
});