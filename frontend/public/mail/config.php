<?php
// =====================================================================
// HealthCoCare enquiry mailer — SMTP settings (server-side only).
// Fill these in on your hosting. Your hosting control panel (cPanel etc.)
// shows the SMTP host/port for your email account.
// =====================================================================
return [
    'smtp_host'     => '',                 // e.g. 'mail.your-domain.com' or 'smtp.gmail.com'
    'smtp_port'     => 587,                // 587 = STARTTLS, 465 = SSL
    'smtp_secure'   => 'tls',              // 'tls' (STARTTLS) or 'ssl'
    'smtp_user'     => '',                 // full mailbox login, e.g. 'enquiries@your-domain.com'
    'smtp_password' => '',
    'from_email'    => '',                 // usually the same as smtp_user
    'from_name'     => 'HealthCoCare Website',
    'to_email'      => '',                 // where new enquiries are delivered
    'max_files'     => 5,
    'max_file_mb'   => 10,
];
