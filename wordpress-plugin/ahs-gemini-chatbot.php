<?php
/**
 * Plugin Name: AHS Gemini Chatbot
 * Description: WordPress plugin for Academic Health System chatbot with Gemini integration.
 * Version: 0.1.0
 * Author: AHS Generator
 * Text Domain: ahs-gemini-chatbot
 */

if (!defined('ABSPATH')) {
    exit;
}

define('AHS_GEMINI_CHATBOT_VERSION', '0.1.0');
define('AHS_GEMINI_CHATBOT_PLUGIN_DIR', plugin_dir_path(__FILE__));

add_action('init', 'ahs_gemini_chatbot_init');
register_activation_hook(__FILE__, 'ahs_gemini_chatbot_activate');
add_action('wp_enqueue_scripts', 'ahs_gemini_chatbot_enqueue_assets');
add_action('admin_enqueue_scripts', 'ahs_gemini_chatbot_admin_assets');
add_action('admin_menu', 'ahs_gemini_chatbot_admin_menu');
add_action('rest_api_init', 'ahs_gemini_chatbot_register_rest_routes');
add_shortcode('ahs_gemini_chatbot', 'ahs_gemini_chatbot_shortcode');

function ahs_gemini_chatbot_activate() {
    add_option('ahs_gemini_api_key', '');
    add_option('ahs_gemini_model', 'gemini-1.5-pro');
    add_option('ahs_gemini_data_entries', []);
}

function ahs_gemini_chatbot_init() {
    load_plugin_textdomain('ahs-gemini-chatbot', false, dirname(plugin_basename(__FILE__)) . '/languages');
}

function ahs_gemini_chatbot_enqueue_assets() {
    wp_enqueue_style('ahs-gemini-chatbot-style', plugins_url('assets/css/chat.css', __FILE__), [], AHS_GEMINI_CHATBOT_VERSION);
    wp_enqueue_script('ahs-gemini-chatbot-script', plugins_url('assets/js/chat.js', __FILE__), ['wp-api-fetch'], AHS_GEMINI_CHATBOT_VERSION, true);
    wp_localize_script('ahs-gemini-chatbot-script', 'AHS_Gemini_Chatbot', [
        'restUrl' => esc_url_raw(rest_url('ahs-gemini/v1/chat')),
        'nonce' => wp_create_nonce('wp_rest'),
    ]);
}

function ahs_gemini_chatbot_admin_assets($hook) {
    if ($hook !== 'settings_page_ahs-gemini-chatbot') {
        return;
    }
    wp_enqueue_style('ahs-gemini-admin-style', plugins_url('assets/css/chat.css', __FILE__), [], AHS_GEMINI_CHATBOT_VERSION);
    wp_enqueue_script('ahs-gemini-admin-script', plugins_url('assets/js/admin.js', __FILE__), ['wp-api-fetch'], AHS_GEMINI_CHATBOT_VERSION, true);
    wp_localize_script('ahs-gemini-admin-script', 'AHS_Gemini_Admin', [
        'restUrl' => esc_url_raw(rest_url('ahs-gemini/v1')),
        'nonce' => wp_create_nonce('wp_rest'),
    ]);
}

function ahs_gemini_chatbot_admin_menu() {
    add_options_page(
        __('AHS Gemini Chatbot', 'ahs-gemini-chatbot'),
        __('AHS Gemini Chatbot', 'ahs-gemini-chatbot'),
        'manage_options',
        'ahs-gemini-chatbot',
        'ahs_gemini_chatbot_admin_page'
    );
}

function ahs_gemini_chatbot_admin_page() {
    if (!current_user_can('manage_options')) {
        return;
    }

    if (isset($_POST['ahs_gemini_settings_submit']) && check_admin_referer('ahs_gemini_settings')) {
        update_option('ahs_gemini_api_key', sanitize_text_field($_POST['ahs_gemini_api_key'] ?? ''));
        update_option('ahs_gemini_model', sanitize_text_field($_POST['ahs_gemini_model'] ?? 'gemini-1.5-pro'));
        echo '<div class="notice notice-success is-dismissible"><p>' . esc_html__('Settings saved.', 'ahs-gemini-chatbot') . '</p></div>';
    }

    $api_key = get_option('ahs_gemini_api_key', '');
    $model = get_option('ahs_gemini_model', 'gemini-1.5-pro');
    $data_entries = get_option('ahs_gemini_data_entries', []);
    ?>
    <div class="wrap">
        <h1><?php esc_html_e('AHS Gemini Chatbot Settings', 'ahs-gemini-chatbot'); ?></h1>
        <form method="post" action="">
            <?php wp_nonce_field('ahs_gemini_settings'); ?>
            <table class="form-table">
                <tr>
                    <th scope="row"><label for="ahs_gemini_api_key"><?php esc_html_e('Gemini API Key', 'ahs-gemini-chatbot'); ?></label></th>
                    <td><input name="ahs_gemini_api_key" type="text" id="ahs_gemini_api_key" value="<?php echo esc_attr($api_key); ?>" class="regular-text"></td>
                </tr>
                <tr>
                    <th scope="row"><label for="ahs_gemini_model"><?php esc_html_e('Gemini Model', 'ahs-gemini-chatbot'); ?></label></th>
                    <td><input name="ahs_gemini_model" type="text" id="ahs_gemini_model" value="<?php echo esc_attr($model); ?>" class="regular-text"></td>
                </tr>
            </table>
            <?php submit_button(__('Save Settings', 'ahs-gemini-chatbot'), 'primary', 'ahs_gemini_settings_submit'); ?>
        </form>

        <h2><?php esc_html_e('Admin Dashboard', 'ahs-gemini-chatbot'); ?></h2>
        <p><?php esc_html_e('Chatbot tester and saved data entries are available below.', 'ahs-gemini-chatbot'); ?></p>

        <section class="ahs-gemini-admin-panel">
            <h3><?php esc_html_e('Chatbot Tester', 'ahs-gemini-chatbot'); ?></h3>
            <div id="ahs-gemini-admin-chat"></div>
        </section>

        <section class="ahs-gemini-admin-panel">
            <h3><?php esc_html_e('Saved Data Entries', 'ahs-gemini-chatbot'); ?></h3>
            <ul>
                <?php foreach ((array) $data_entries as $entry) : ?>
                    <li><strong><?php echo esc_html($entry['title'] ?? ''); ?>:</strong> <?php echo esc_html($entry['value'] ?? ''); ?></li>
                <?php endforeach; ?>
            </ul>
        </section>
    </div>
    <?php
}

function ahs_gemini_chatbot_shortcode($atts) {
    return '<div id="ahs-gemini-chatbot" class="ahs-gemini-chatbot">
        <div class="ahs-gemini-chat-header">
            <h2>Academic Health System Chatbot</h2>
            <p>Chatbot kesehatan AHS siap membantu Anda.</p>
        </div>
        <div id="ahs-gemini-chat-messages" class="ahs-gemini-chat-messages"></div>
        <form id="ahs-gemini-chat-form" class="ahs-gemini-chat-form">
            <input type="text" id="ahs-gemini-chat-input" placeholder="Ketik pesan Anda..." />
            <button type="submit">Kirim</button>
        </form>
    </div>';
}

function ahs_gemini_chatbot_register_rest_routes() {
    register_rest_route('ahs-gemini/v1', '/chat', [
        'methods' => 'POST',
        'callback' => 'ahs_gemini_chatbot_handle_chat',
        'permission_callback' => '__return_true',
    ]);
    register_rest_route('ahs-gemini/v1', '/data', [
        'methods' => 'GET',
        'callback' => 'ahs_gemini_chatbot_get_data',
        'permission_callback' => function () {
            return current_user_can('manage_options');
        },
    ]);
    register_rest_route('ahs-gemini/v1', '/data', [
        'methods' => 'POST',
        'callback' => 'ahs_gemini_chatbot_add_data',
        'permission_callback' => function () {
            return current_user_can('manage_options');
        },
    ]);
}

function ahs_gemini_chatbot_handle_chat(WP_REST_Request $request) {
    $prompt = sanitize_text_field($request->get_param('prompt'));
    if (empty($prompt)) {
        return new WP_REST_Response(['error' => 'Prompt is required.'], 400);
    }

    $system_prompt = 'You are a helpful chatbot for Academic Health System (AHS), a health website focused on academic and medical information. Respond professionally, accurately, and helpfully. Provide general health information and always remind users to consult a healthcare professional for specific medical advice.';
    $api_key = get_option('ahs_gemini_api_key', '');
    $model = get_option('ahs_gemini_model', 'gemini-1.5-pro');

    if (empty($api_key)) {
        return new WP_REST_Response([
            'prompt' => $prompt,
            'output' => 'Halo! Saya adalah chatbot Academic Health System (AHS). Saya di sini untuk membantu Anda dengan informasi kesehatan akademik dan umum. Jika Anda memerlukan saran medis yang spesifik, silakan konsultasikan dengan tenaga medis profesional.',
        ]);
    }

    $endpoint = sprintf('https://gemini.googleapis.com/v1/models/%s:generateText', $model);
    $body = [
        'prompt' => [
            'text' => $system_prompt . "\n\nUser: " . $prompt . "\nAssistant:",
        ],
        'temperature' => 0.7,
        'maxOutputTokens' => 512,
    ];

    $response = wp_remote_post($endpoint, [
        'headers' => [
            'Content-Type' => 'application/json',
            'Authorization' => 'Bearer ' . $api_key,
        ],
        'body' => wp_json_encode($body),
        'timeout' => 30,
    ]);

    if (is_wp_error($response)) {
        return new WP_REST_Response(['error' => 'Gemini request failed: ' . $response->get_error_message()], 500);
    }

    $code = wp_remote_retrieve_response_code($response);
    $data = json_decode(wp_remote_retrieve_body($response), true);

    if ($code !== 200) {
        return new WP_REST_Response(['error' => 'Gemini API error', 'details' => $data], 500);
    }

    $output = $data['candidates'][0]['output'] ?? $data['output'][0]['content'] ?? '';
    if (empty($output)) {
        $output = 'Maaf, tidak ada respons yang diterima dari Gemini.';
    }

    return new WP_REST_Response(['prompt' => $prompt, 'output' => $output]);
}

function ahs_gemini_chatbot_get_data() {
    return new WP_REST_Response(['data' => get_option('ahs_gemini_data_entries', [])]);
}

function ahs_gemini_chatbot_add_data(WP_REST_Request $request) {
    $title = sanitize_text_field($request->get_param('title'));
    $value = sanitize_textarea_field($request->get_param('value'));
    if (empty($title) || empty($value)) {
        return new WP_REST_Response(['error' => 'Title and value are required.'], 400);
    }

    $entries = get_option('ahs_gemini_data_entries', []);
    $entries[] = [
        'id' => wp_generate_uuid4(),
        'title' => $title,
        'value' => $value,
        'created_at' => current_time('mysql'),
    ];
    update_option('ahs_gemini_data_entries', $entries);

    return new WP_REST_Response(['message' => 'Data saved.', 'entry' => end($entries)]);
}
