-- Missing translation keys used in the project but absent from translations.md.
-- Existing group: card -> dictionary_groups.id = 17.

INSERT INTO dictionary (id, keyword, value, group_id, is_active, created_at, updated_at) VALUES (416, 'essaysSent', 'Essays sent', 17, TRUE, NOW(), NOW());
INSERT INTO dictionary (id, keyword, value, group_id, is_active, created_at, updated_at) VALUES (417, 'myInfo', 'My info', 17, TRUE, NOW(), NOW());
