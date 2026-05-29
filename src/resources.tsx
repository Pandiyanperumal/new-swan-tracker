
import { HistoryMenu, HistoryResource } from './views/history.tsx';
import { UsersMenu, UsersResource } from './views/users.tsx';
import { DocumentTemplatesMenu, DocumentTemplatesResource } from './views/document_templates.tsx';
import { DigitalSignaturesResource } from './views/digital_signatures.tsx';
import { isHistoryModuleActive, isDocumentGenerationModuleActive, AutoLayoutMenu, NestedMenu } from '@mahaswami/vc-frontend';
import GearIcon from '@mui/icons-material/Settings';
import { ProjectsResource, ProjectsMenu } from './views/projects.tsx';
import { ItemTypesResource, ItemTypesMenu } from './views/item_types.tsx';
import { PrioritiesResource, PrioritiesMenu } from './views/priorities.tsx';
import { ResolutionsResource, ResolutionsMenu } from './views/resolutions.tsx';
import { MilestonesResource, MilestonesMenu } from './views/milestones.tsx';
import { ProjectUsersResource, ProjectUsersMenu } from './views/project_users.tsx';
import { ItemsResource, ItemsMenu, ItemCommentsResource, ItemCommentsMenu} from './views/items.tsx';


export const configureResources = (_permissions: any) => {
    let result = [
        HistoryResource,
        UsersResource,
        DocumentTemplatesResource,
        DigitalSignaturesResource,
        ProjectsResource,
        ItemTypesResource,
        PrioritiesResource,
        ResolutionsResource,
        MilestonesResource,
        ProjectUsersResource,
        ItemsResource,
        ItemCommentsResource,

    ]

    return result;
}

export const configureMenus = (permissions: any) => {

    //TODO: This could be done in a less verbose way by having a hash and use React.createElement style

        const superAdminMenus =
        <>
        </>

        const adminMenusAll =
        <>
            <AutoLayoutMenu>

                <ProjectsMenu />
                <ItemTypesMenu />
                <PrioritiesMenu />
                <ResolutionsMenu />
                <MilestonesMenu />
                <ProjectUsersMenu />
                <ItemsMenu />
                <ItemCommentsMenu />
                <NestedMenu label="Settings" icon={<GearIcon />} defaultOpen={false}>
                    {isDocumentGenerationModuleActive() && <DocumentTemplatesMenu />}
                    {isHistoryModuleActive() && <HistoryMenu />}
                    <UsersMenu />
                </NestedMenu>

            </AutoLayoutMenu>
        </>

        if ('super_admin' === permissions) {
            return superAdminMenus;
        }
        if ('admin' === permissions) {
            return adminMenusAll;
        }
        return adminMenusAll;

}

export const configureLandingPage = (_permissions: any) => {
    return {
        "super_admin": "/tenants",
    }
}