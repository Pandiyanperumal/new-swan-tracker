import { Resource, createDefaults, tableDefaults,
	editDefaults, formDefaults, listDefaults,
	showDefaults, RowActions, DataTable, SimpleShowLayout, SimpleForm,
	type ResourceActionDefs, type FieldSchema, CardGrid, recordRep, createReferenceField, createReferenceInput, ReferenceLiveFilter, ChoicesLiveFilter, TextLiveFilter} from '@mahaswami/vc-frontend';
import { People } from '@mui/icons-material';
import { Create, Edit, List, Menu, Show,
    type ListProps, SelectField, SelectInput, AutocompleteInput, required} from "react-admin";
import { UsersReferenceField, UsersReferenceInput } from './users.js';
import { ProjectsReferenceField, ProjectsReferenceInput } from './projects.js';

export const RESOURCE = "project_users"
export const ICON = People
export const PREFETCH: string[] = ["users", "projects"]

export const ProjectUsersReferenceField = createReferenceField(RESOURCE, PREFETCH);
export const ProjectUsersReferenceInput = createReferenceInput(RESOURCE, PREFETCH);
const projectUsersActionDefs: ResourceActionDefs = {};

export const userPermissionChoices = [{ id: 'admin', name: 'Admin' }, { id: 'member', name: 'Member' }];
export const UserPermissionChoiceField = (props: any) => <SelectField {...props} choices={userPermissionChoices} />;

const filters = [
    <TextLiveFilter source="search" show />,
    <ReferenceLiveFilter source="user_id" reference="users" label="User" />,
    <ReferenceLiveFilter source="project_id" reference="projects" label="Project" />,
    <ChoicesLiveFilter source="user_permission" label="User Permission" choiceLabels={userPermissionChoices} show />
]

export const ProjectUsersList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)}>
            <DataTable {...tableDefaults(RESOURCE)}>
                <DataTable.Col source="user_id" field={UsersReferenceField}/>
                <DataTable.Col source="project_id" field={ProjectsReferenceField}/>
                <DataTable.Col source="user_permission" field={UserPermissionChoiceField} />
                <RowActions/>
            </DataTable>
        </List>
    )
}

export const ProjectUsersCardList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)} component={'div'}>
            <CardGrid title={<UsersReferenceField source="user_id" variant='h6' link={false} />}>
                <ProjectsReferenceField source="project_id" />
                <SelectField source="user_permission" choices={userPermissionChoices} />
            </CardGrid>
        </List>
    )
}

const ProjectUserForm = (props: any) => {
    return (
        <SimpleForm {...formDefaults(props)}>
            <UsersReferenceInput source="user_id">
                <AutocompleteInput validate={required()} />
            </UsersReferenceInput>
            <ProjectsReferenceInput source="project_id">
                <AutocompleteInput validate={required()} />
            </ProjectsReferenceInput>
            <SelectInput source="user_permission" choices={userPermissionChoices} validate={required()} />
        </SimpleForm>
    )
}

const ProjectUserEdit = (props: any) => {
    return (
        <Edit {...editDefaults(props)}>
            <ProjectUserForm />
        </Edit>
    )
}

const ProjectUserCreate = (props: any) => {
    return (
    	<Create {...createDefaults(props)}>
            <ProjectUserForm />
        </Create>
    )
}

const ProjectUserShow = (props: any) => {
    return (
        <Show {...showDefaults(props)}>
            <SimpleShowLayout>
                <UsersReferenceField source="user_id" />
                <ProjectsReferenceField source="project_id" />
                <SelectField source="user_permission" choices={userPermissionChoices} />
            </SimpleShowLayout>
        </Show>
    )
}

const projectUsersFieldSchema: FieldSchema = {
    user_id: { required: true, resource: 'users' },
    project_id: { required: true, resource: 'projects' },
    user_permission: { type: 'choice', ui: 'select', required: true, choices: userPermissionChoices }
};
const projectUsersSearchableFields: string[] = [
    'project.name',
    'user_permission'
];

export const ProjectUsersResource = (
    <Resource
        name={RESOURCE}
        icon={ICON}
        prefetch={PREFETCH}
        recordRepresentation={(record: any) => recordRep('users', record.user)}
        fieldSchema={ projectUsersFieldSchema}
        actionDefs={ projectUsersActionDefs}
        searchableFields={ projectUsersSearchableFields}
        filters={filters}
        filtersPlacement="top"
        list={<ProjectUsersList/>}
        create={<ProjectUserCreate/>}
        edit={<ProjectUserEdit/>}
        show={<ProjectUserShow/>}
        hasDialog
        hasLiveUpdate
        hasFilterChooser
        cardList={<ProjectUsersCardList/>}
        sort={{ field: 'project.name', order: 'ASC' }}
    />
)
export const ProjectUsersMenu = () => (
    <Menu.Item to={`/${RESOURCE}`} primaryText="Project Users" leftIcon={<ICON />} />
)
