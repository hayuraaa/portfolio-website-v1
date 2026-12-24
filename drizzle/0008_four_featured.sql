-- The home page highlights four projects. Where exactly five are featured, the first one moves to "More work".
UPDATE `projects` SET `is_featured` = 0 WHERE `id` = (SELECT `id` FROM `projects` WHERE `is_featured` = 1 AND `is_published` = 1 ORDER BY `sort_order`, `completed_on` DESC, `id` DESC LIMIT 1) AND (SELECT count(*) FROM `projects` WHERE `is_featured` = 1 AND `is_published` = 1) = 5;
