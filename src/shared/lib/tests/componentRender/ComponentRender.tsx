import { ReactNode } from "react";
import {render} from '@testing-library/react'
import { I18nextProvider } from "react-i18next";
import i18nForTests from '@/shared/config/i18n/i18nForTests'
import { MemoryRouter } from "react-router-dom";
import { getRouteMain } from "@/shared/const/router";
import { StateSchema, StoreProvider } from "@/app/providers/StoreProvider";
import { ReducersMapObject } from "@reduxjs/toolkit";
import { Theme } from "@/shared/const/theme";
// eslint-disable-next-line 
import { ThemeProvider } from "@/app/providers/ThemeProvider";
// eslint-disable-next-line 
import '@/app/styles/index.scss'

export interface ComponentRenderOptions {
    route?: string;
    initialState?: DeepPartial<StateSchema>;
    asyncReducers?: DeepPartial<ReducersMapObject<StateSchema>>;
    theme?: Theme;
}

interface TestProviderProps {
    children: ReactNode;
    options?: ComponentRenderOptions;
}

export function TestProvider(props: TestProviderProps) {
    const { children, options={} } = props;

    const {
        route = getRouteMain(),
        initialState,
        asyncReducers,
        theme = Theme.LIGHT,
    }  = options

    return (
        <MemoryRouter initialEntries={[route]}>
            <StoreProvider asyncReducers={asyncReducers} initialState={initialState}>
                <I18nextProvider i18n={i18nForTests}>
                    <ThemeProvider initialTheme={theme}>
                        <div className={`app ${theme}`}>
                            {children}
                        </div>
                    </ThemeProvider>
                </I18nextProvider>
            </StoreProvider>
        </MemoryRouter>
    )
}

export function ComponentRender(component: ReactNode, options: ComponentRenderOptions = {}) {

    render(
        <TestProvider options={options}>{component}</TestProvider>
    )
}