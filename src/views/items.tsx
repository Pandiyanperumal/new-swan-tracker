import { Resource, createDefaults, tableDefaults,
	editDefaults, formDefaults, listDefaults,
	showDefaults, RowActions, DataTable, SimpleShowLayout, SimpleForm,
	TabbedDetailLayout, createReferenceField, createReferenceInput, recordRep,
	type ResourceActionDefs, type FieldSchema, RichTextField, RichTextInput, AutoReferenceNumberInput, CardGrid, ReferenceLiveFilter, ChoicesLiveFilter, DateLiveFilter, TextLiveFilter} from '@mahaswami/vc-frontend';
import { Inventory, Category} from '@mui/icons-material';
import { Create, Edit, List, Menu, Show,
    type ListProps, TextField, TextInput, DateField, DateInput, SelectField, SelectInput, AutocompleteInput, FileField, FileInput, required} from "react-admin";
import { ResolutionsReferenceField, ResolutionsReferenceInput } from './resolutions.js';
import { ReportedByUsersReferenceField, ReportedByUsersReferenceInput } from './reported_by_users.js';
import { AssignedToUsersReferenceField, AssignedToUsersReferenceInput } from './assigned_to_users.js';
import { MilestonesReferenceField, MilestonesReferenceInput } from './milestones.js';
import { ItemTypesReferenceField, ItemTypesReferenceInput } from './item_types.js';
import { PrioritiesReferenceField, PrioritiesReferenceInput } from './priorities.js';
import { CreatedByUsersReferenceField, CreatedByUsersReferenceInput } from './created_by_users.js';
import { UpdatedByUsersReferenceField, UpdatedByUsersReferenceInput } from './updated_by_users.js';
import { ProjectsReferenceField, ProjectsReferenceInput } from './projects.js';
import { UsersReferenceField, UsersReferenceInput } from './users.js';
import { Box } from '@mui/material';

export const RESOURCE = "items"
export const DETAIL_RESOURCES: string[] = ["item_comments"]
export const ICON = Inventory
export const DETAIL_ICONS: any[] = [Category]
export const PREFETCH: string[] = ["resolutions", "reported_by_users", "assigned_to_users", "milestones", "item_types", "priorities", "created_by_users", "updated_by_users", "projects"]
export const DETAIL_PREFETCH: string[][] = [[RESOURCE, "users", "projects"]]

export const ItemsReferenceField = createReferenceField(RESOURCE, PREFETCH);
export const ItemsReferenceInput = createReferenceInput(RESOURCE, PREFETCH);
export const ItemCommentsReferenceField = createReferenceField(DETAIL_RESOURCES[0], DETAIL_PREFETCH[0]);
export const ItemCommentsReferenceInput = createReferenceInput(DETAIL_RESOURCES[0], DETAIL_PREFETCH[0]);
const itemsActionDefs: ResourceActionDefs = {};

export const statusChoices = [{ id: 'open', name: 'Open' }, { id: 'closed', name: 'Closed' }];
export const StatusChoiceField = (props: any) => <SelectField {...props} choices={statusChoices} />;

const filters = [
    <TextLiveFilter source="search" show />,
    <ChoicesLiveFilter source="status" label="Status" choiceLabels={statusChoices} show />,
    <ReferenceLiveFilter source="resolution_id" reference="resolutions" label="Resolution" />,
    <ReferenceLiveFilter source="reported_by_user_id" reference="reported_by_users" label="Reported By User" />,
    <ReferenceLiveFilter source="assigned_to_user_id" reference="assigned_to_users" label="Assigned To User" />,
    <ReferenceLiveFilter source="milestone_id" reference="milestones" label="Milestone" />,
    <ReferenceLiveFilter source="item_type_id" reference="item_types" label="Item Type" />,
    <ReferenceLiveFilter source="priority_id" reference="priorities" label="Priority" />,
    <DateLiveFilter source="created_date" label="Created" />,
    <DateLiveFilter source="updated_date" label="Updated" />,
    <ReferenceLiveFilter source="created_by_user_id" reference="created_by_users" label="Created By User" />,
    <ReferenceLiveFilter source="updated_by_user_id" reference="updated_by_users" label="Updated By User" />,
    <ReferenceLiveFilter source="project_id" reference="projects" label="Project" />
]

export const ItemsList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)}>
            <DataTable {...tableDefaults(RESOURCE)} hiddenColumns={['milestone_id', 'item_type_id', 'priority_id', 'item_reference_no', 'created_date', 'updated_date', 'created_by_user_id', 'updated_by_user_id', 'project_id']} >
                <DataTable.Col source="title" />
                <DataTable.Col source="status" field={StatusChoiceField} />
                <DataTable.Col source="resolution_id" field={ResolutionsReferenceField}/>
                <DataTable.Col source="reported_by_user_id" field={ReportedByUsersReferenceField}/>
                <DataTable.Col source="assigned_to_user_id" field={AssignedToUsersReferenceField}/>
                <DataTable.Col source="milestone_id" field={MilestonesReferenceField}/>
                <DataTable.Col source="item_type_id" field={ItemTypesReferenceField}/>
                <DataTable.Col source="priority_id" field={PrioritiesReferenceField}/>
                <DataTable.Col source="item_reference_no" />
                <DataTable.Col source="created_date" field={DateField}/>
                <DataTable.Col source="updated_date" field={DateField}/>
                <DataTable.Col source="created_by_user_id" field={CreatedByUsersReferenceField}/>
                <DataTable.Col source="updated_by_user_id" field={UpdatedByUsersReferenceField}/>
                <DataTable.Col source="project_id" field={ProjectsReferenceField}/>
                <RowActions/>
            </DataTable>
        </List>
    )
}

export const ItemsCardList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)} component={'div'}>
            <CardGrid title={<TextField source="title" variant='h6' />}>
                <SelectField source="status" choices={statusChoices} />
                <ResolutionsReferenceField source="resolution_id" />
            </CardGrid>
        </List>
    )
}

const DetailResources = (props: any) => (
    <TabbedDetailLayout {...props}>
        <ItemCommentsList resource={DETAIL_RESOURCES[0]}/>
    </TabbedDetailLayout>
)

const ItemForm = (props: any) => {
    return (
        <SimpleForm {...formDefaults(props)}>
            <Box width="100%" display="grid" gridTemplateColumns={{ xs: '1fr', md: '1fr 1fr' }} gap="1rem">
                
                <TextInput source="title" validate={required()} />
                            <SelectInput source="status" choices={statusChoices} validate={required()} />
                            <RichTextInput source="description" />
                            <ResolutionsReferenceInput source="resolution_id" />
                            <ReportedByUsersReferenceInput source="reported_by_user_id" />
                            <AssignedToUsersReferenceInput source="assigned_to_user_id" />
                            <MilestonesReferenceInput source="milestone_id" />
                            <ItemTypesReferenceInput source="item_type_id">
                                <AutocompleteInput validate={required()} />
                            </ItemTypesReferenceInput>
                            <PrioritiesReferenceInput source="priority_id" />
                            <FileInput source="attachments" multiple>
                                <FileField source="src" title="title" />
                            </FileInput>
                            <AutoReferenceNumberInput source="item_reference_no" format="ITE-NNNN" />
                            <DateInput source="created_date" />
                            <DateInput source="updated_date" />
                            <CreatedByUsersReferenceInput source="created_by_user_id" />
                            <UpdatedByUsersReferenceInput source="updated_by_user_id" />
                            <ProjectsReferenceInput source="project_id" />
            </Box>
            <DetailResources/>
        </SimpleForm>
    )
}

const ItemCreate = (props: any) => {
    return (
        <Create {...createDefaults(props)}>
            <ItemForm />
        </Create>
    )
}

const ItemEdit = (props: any) => {
    return (
        <Edit {...editDefaults(props)}>
            <ItemForm/>
        </Edit>
    )
}

const ItemShow = (props: any) => {
    return (
        <Show {...showDefaults(props)}>
            <SimpleShowLayout display="grid"  gridTemplateColumns={{ xs: '1fr', md: '1fr 1fr' }}  gap="1rem" >
                <TextField source="title" />
                <SelectField source="status" choices={statusChoices} />
                <RichTextField source="description" />
                <ResolutionsReferenceField source="resolution_id" />
                <ReportedByUsersReferenceField source="reported_by_user_id" />
                <AssignedToUsersReferenceField source="assigned_to_user_id" />
                <MilestonesReferenceField source="milestone_id" />
                <ItemTypesReferenceField source="item_type_id" />
                <PrioritiesReferenceField source="priority_id" />
                <FileField source="attachments" src="src" title="title" />
                <TextField source="item_reference_no" />
                <DateField source="created_date" />
                <DateField source="updated_date" />
                <CreatedByUsersReferenceField source="created_by_user_id" />
                <UpdatedByUsersReferenceField source="updated_by_user_id" />
                <ProjectsReferenceField source="project_id" />
            </SimpleShowLayout>
            <DetailResources/>
        </Show>
    )
}

const itemsFieldSchema: FieldSchema = {
    title: { required: true },
    status: { type: 'choice', ui: 'select', required: true, choices: statusChoices },
    description: { ui: 'rich' },
    resolution_id: { resource: 'resolutions' },
    reported_by_user_id: { resource: 'reported_by_users' },
    assigned_to_user_id: { resource: 'assigned_to_users' },
    milestone_id: { resource: 'milestones' },
    item_type_id: { required: true, resource: 'item_types' },
    priority_id: { resource: 'priorities' },
    attachments: {},
    item_reference_no: { autoAssign: { format: 'ITE-NNNN' } },
    created_date: {},
    updated_date: {},
    created_by_user_id: { resource: 'created_by_users' },
    updated_by_user_id: { resource: 'updated_by_users' },
    project_id: { resource: 'projects' }
};

const detail0Filters = [
    <TextLiveFilter source="search" show />,
    <ReferenceLiveFilter source="item_id" reference="items" label="Item" />,
    <DateLiveFilter source="created_date" label="Created" />,
    <ReferenceLiveFilter source="user_id" reference="users" label="User" />,
    <ReferenceLiveFilter source="project_id" reference="projects" label="Project" />
]

const ItemCommentForm = (props: any) => {
    return (
        <SimpleForm {...formDefaults(props)}>
            <ItemsReferenceInput source="item_id">
                <AutocompleteInput validate={required()} />
            </ItemsReferenceInput>
            <RichTextInput source="description" />
            <DateInput source="created_date" />
            <UsersReferenceInput source="user_id" />
            <ProjectsReferenceInput source="project_id" />
        </SimpleForm>
    )
}

export const ItemCommentsList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)}>
            <DataTable {...tableDefaults(props)}>
                <DataTable.Col source="item_id" field={ItemsReferenceField}/>
                <DataTable.Col source="created_date" field={DateField}/>
                <DataTable.Col source="user_id" field={UsersReferenceField}/>
                <DataTable.Col source="project_id" field={ProjectsReferenceField}/>
                <RowActions/>
            </DataTable>
        </List>
    )
}

export const ItemCommentsCardList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)} component={'div'}>
            <CardGrid title={<ItemsReferenceField source="item_id" variant='h6' link={false} />}>
                <DateField source="created_date" />
                <UsersReferenceField source="user_id" />
            </CardGrid>
        </List>
    )
}

const ItemCommentCreate = (props: any) => {
    return (
    	<Create {...createDefaults(props)}>
            <ItemCommentForm />
        </Create>
    )
}

const ItemCommentEdit = (props: any) => {
    return (
        <Edit {...editDefaults(props)}>
            <ItemCommentForm />
        </Edit>
    )
}

const ItemCommentShow = (props: any) => {
    return (
        <Show {...showDefaults(props)}>
            <SimpleShowLayout>
                <ItemsReferenceField source="item_id" />
                <RichTextField source="description" />
                <DateField source="created_date" />
                <UsersReferenceField source="user_id" />
                <ProjectsReferenceField source="project_id" />
            </SimpleShowLayout>
        </Show>
    )
}

export const ItemsResource = (
    <Resource
        name={RESOURCE}
        icon={ICON}
        prefetch={PREFETCH}
        fieldSchema={ itemsFieldSchema}
        actionDefs={ itemsActionDefs}
        filters={filters}
        filtersPlacement="top"
        list={<ItemsList/>}
        create={<ItemCreate/>}
        edit={<ItemEdit/>}
        show={<ItemShow/>}
        hasDialog
        hasLiveUpdate
        hasFilterChooser
        cardList={<ItemsCardList/>}
        hasColumnChooser
        sort={{ field: 'title', order: 'ASC' }}
    />
)

const itemCommentsActionDefs: ResourceActionDefs = {};

const itemCommentsFieldSchema: FieldSchema = {
    item_id: { required: true, resource: 'items' },
    description: { ui: 'rich' },
    created_date: {},
    user_id: { resource: 'users' },
    project_id: { resource: 'projects' }
};

const itemCommentsSearchableFields: string[] = [];

export const ItemCommentsResource = (
    <Resource
        name={DETAIL_RESOURCES[0]}
        icon={DETAIL_ICONS[0]}
        prefetch={DETAIL_PREFETCH[0]}
        recordRepresentation={(record: any) => `${recordRep(RESOURCE, record.item)} ${recordRep('items', record.item)}`}
        fieldSchema={itemCommentsFieldSchema}
        actionDefs={itemCommentsActionDefs}
        searchableFields={itemCommentsSearchableFields}
        cardList={<ItemCommentsCardList/>}
        filters={detail0Filters}
        filtersPlacement="top"
        list={<ItemCommentsList/>}
        create={<ItemCommentCreate/>}
        edit={<ItemCommentEdit/>}
        show={<ItemCommentShow/>}
        hasDialog
        hasLiveUpdate
        hasFilterChooser
    />
)

export const ItemsMenu = () => (
    <Menu.Item to={`/${RESOURCE}`} primaryText="Items" leftIcon={<ICON />} />
)

export const ItemCommentsMenu = () => (
    <Menu.Item to={`/${DETAIL_RESOURCES[0]}`} primaryText="Item Comments" leftIcon={<Category />} />
);
