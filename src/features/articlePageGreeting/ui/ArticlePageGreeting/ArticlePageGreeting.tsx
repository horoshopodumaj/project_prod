import { memo, useEffect, useState } from 'react';
import { Modal } from '@/shared/ui/Modal';
import { useTranslation } from 'react-i18next';
import { Text } from '@/shared';
import { saveJsonSettings, useJsonSettings } from '@/entities/User';
import { useAppDispatch } from '@/shared/lib/hooks/useAppDispatch/useAppDispatch';
import { isMobile } from 'react-device-detect';
import { Drawer } from '@/shared/ui/Drawer';

const ArticlePageGreeting = () => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const dispatch = useAppDispatch();

    const { isArticlesPageHasBeenOpen } = useJsonSettings();

    useEffect(() => {
        if (!isArticlesPageHasBeenOpen) {
            setIsOpen(true);
            dispatch(saveJsonSettings({ isArticlesPageHasBeenOpen: true }));
        }
    }, [isArticlesPageHasBeenOpen, dispatch]);

    const onClose = () => setIsOpen(false);

    const text = (
        <Text
            title={t('Добро пожаловать на страницу статей')}
            text={t(
                'Здесь вы можете искать и просматривать статьи на разные темы',
            )}
        />
    );

    if (isMobile) {
        return <Drawer>{text}</Drawer>;
    }

    return (
        <Modal lazy isOpen={isOpen} onClose={onClose}>
            {text}
        </Modal>
    );
};

export default memo(ArticlePageGreeting);
