import { classNames } from '@/shared/lib/classNames/classNames';
import cls from './ArticleDetailsPage.module.scss';
import { memo } from 'react';
import { ArticleDetails } from '@/entities/Article';
import { useParams } from 'react-router-dom';
import { VStack } from '@/shared';

import {
    DymanicModuleLoader,
    ReducersList,
} from '@/shared/lib/components/DymanicModuleLoader/DymanicModuleLoader';

import { Page } from '@/widgets/Page';
import { articlesDetailsReducer } from '../../model/slices';
import { ArticleDetailsPageHeader } from '../ArticleDetailsPageHeader/ArticleDetailsPageHeader';
import { ArticleRecommendationsList } from '@/features/articleRecommendationsList';
import { ArticleDetailsComments } from '../ArticleDetailsComments/ArticleDetailsComments';
import { ArticleRating } from '@/features/articleRating';
import { ToggleFeatures } from '@/shared/lib/features';
import { Counter } from '@/entities/Counter';

interface ArticleDetailsPageProps {
    className?: string;
}

const reducers: ReducersList = {
    articleDetailsPage: articlesDetailsReducer,
};

const ArticleDetailsPage: React.FC<ArticleDetailsPageProps> = (props) => {
    const { className } = props;

    const { id } = useParams<{ id: string }>();

    return (
        <DymanicModuleLoader reducers={reducers}>
            <Page
                className={classNames(cls.articleDetailsPage, {}, [className])}
            >
                <VStack gap="16" max>
                    <ArticleDetailsPageHeader />
                    <ArticleDetails id={id} />
                    <ToggleFeatures
                        feature={'isCounterEnabled'}
                        on={<Counter />}
                        off={<ArticleRating articleId={id} />}
                    />
                    <ToggleFeatures
                        feature={'isArticleRatingEnabled'}
                        on={<></>}
                        off={<ArticleRating articleId={id} />}
                    />
                    <ArticleRecommendationsList />
                    <ArticleDetailsComments id={id} />
                </VStack>
            </Page>
        </DymanicModuleLoader>
    );
};

export default memo(ArticleDetailsPage);
