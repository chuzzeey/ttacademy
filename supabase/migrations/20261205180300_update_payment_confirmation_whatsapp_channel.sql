BEGIN;

UPDATE public.email_templates
SET body_html = replace(
  body_html,
  'If you have any questions in the meantime, feel free to reply to this email or leave us a message on WhatsApp: +234 803 482 6276 (<a href="https://wa.me/2348034826276">Chat with us on WhatsApp</a>).',
  'For academy updates, follow our WhatsApp channel: <a href="https://whatsapp.com/channel/0029Vb9IAqRJUM2jVeBeA52C">Tech Trailblazer Academy WhatsApp channel</a>.'
)
WHERE id = 'payment-confirmation'
  AND body_html LIKE '%https://wa.me/2348034826276%';

COMMIT;
