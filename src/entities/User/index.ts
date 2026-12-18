import { getUserAuthData } from './model/selectors/getUserAuthData/getUserAuthData';
import { getUserInited } from './model/selectors/getUserInited/getUserInited/getUserInited';
import {
    isUserAdmin,
    isUserManager,
    getUserRoles,
} from './model/selectors/roleSelector';
import { userActions, userReducer } from './model/slice/userSlice';
import { UserSchema, User } from './model/types/user';
import { UserRole } from './model/const/const';
import { saveJsonSettings } from './model/services/saveJsonSettings';
import { useJsonSettings } from './model/selectors/jsonSettings';
import { initAuthData } from './model/services/initAuthData';

export {
    userReducer,
    userActions,
    type UserSchema,
    type User,
    UserRole,
    getUserAuthData,
    getUserInited,
    isUserAdmin,
    isUserManager,
    getUserRoles,
    saveJsonSettings,
    useJsonSettings,
    initAuthData,
};
