import { UsersLogic } from './logic/users.ts';
import { ProjectsLogic } from './logic/projects.ts';
import { ItemTypesLogic } from './logic/item_types.ts';
import { PrioritiesLogic } from './logic/priorities.ts';
import { ResolutionsLogic } from './logic/resolutions.ts';
import { MilestonesLogic } from './logic/milestones.ts';
import { ProjectUsersLogic } from './logic/project_users.ts';
import { ItemsLogic, ItemCommentsLogic} from './logic/items.ts';


export const businessLogic = () => {
    return [
        UsersLogic,
        ProjectsLogic,
        ItemTypesLogic,
        PrioritiesLogic,
        ResolutionsLogic,
        MilestonesLogic,
        ProjectUsersLogic,
        ItemsLogic,
        ItemCommentsLogic,

    ];
}    