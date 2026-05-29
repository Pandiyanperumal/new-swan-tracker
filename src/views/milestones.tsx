import { Resource, createDefaults, tableDefaults,
	editDefaults, formDefaults, listDefaults,
	showDefaults, RowActions, DataTable, SimpleShowLayout, SimpleForm,
	type ResourceActionDefs, type FieldSchema, RichTextField, RichTextInput, CardGrid, createReferenceField, createReferenceInput, ReferenceLiveFilter, ChoicesLiveFilter, DateLiveFilter, TextLiveFilter} from '@mahaswami/vc-frontend';
import { Timeline } from '@mui/icons-material';
import { Create, Edit, List, Menu, Show,
    type ListProps, TextField, TextInput, DateField, DateInput, SelectField, SelectInput, required} from "react-admin";
import { ProjectsReferenceField, ProjectsReferenceInput } from './projects.js';

export const RESOURCE = "milestones"
export const ICON = Timeline
export const PREFETCH: string[] = ["projects"]

export const MilestonesReferenceField = createReferenceField(RESOURCE, PREFETCH);
export const MilestonesReferenceInput = createReferenceInput(RESOURCE, PREFETCH);
const milestonesActionDefs: ResourceActionDefs = {};

export const statusChoices = [{ id: 'open', name: 'Open' }, { id: 'closed', name: 'Closed' }];
export const StatusChoiceField = (props: any) => <SelectField {...props} choices={statusChoices} />;

const filters = [
    <TextLiveFilter source="search" show />,
    <DateLiveFilter source="due_date" label="Due" />,
    <ChoicesLiveFilter source="status" label="Status" choiceLabels={statusChoices} show />,
    <ReferenceLiveFilter source="project_id" reference="projects" label="Project" />
]

export const MilestonesList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)}>
            <DataTable {...tableDefaults(RESOURCE)}>
                <DataTable.Col source="name" />
                <DataTable.Col source="due_date" field={DateField}/>
                <DataTable.Col source="status" field={StatusChoiceField} />
                <DataTable.Col source="project_id" field={ProjectsReferenceField}/>
                <RowActions/>
            </DataTable>
        </List>
    )
}

export const MilestonesCardList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)} component={'div'}>
            <CardGrid title={<TextField source="name" variant='h6' />}>
                <DateField source="due_date" />
                <SelectField source="status" choices={statusChoices} />
            </CardGrid>
        </List>
    )
}

const MilestoneForm = (props: any) => {
    return (
        <SimpleForm {...formDefaults(props)}>
            <TextInput source="name" validate={required()} />
            <RichTextInput source="description" />
            <DateInput source="due_date" />
            <SelectInput source="status" choices={statusChoices} validate={required()} />
            <ProjectsReferenceInput source="project_id" />
        </SimpleForm>
    )
}

const MilestoneEdit = (props: any) => {
    return (
        <Edit {...editDefaults(props)}>
            <MilestoneForm />
        </Edit>
    )
}

const MilestoneCreate = (props: any) => {
    return (
    	<Create {...createDefaults(props)}>
            <MilestoneForm />
        </Create>
    )
}

const MilestoneShow = (props: any) => {
    return (
        <Show {...showDefaults(props)}>
            <SimpleShowLayout>
                <TextField source="name" />
                <RichTextField source="description" />
                <DateField source="due_date" />
                <SelectField source="status" choices={statusChoices} />
                <ProjectsReferenceField source="project_id" />
            </SimpleShowLayout>
        </Show>
    )
}

const milestonesFieldSchema: FieldSchema = {
    name: { required: true },
    description: { ui: 'rich' },
    due_date: {},
    status: { type: 'choice', ui: 'select', required: true, choices: statusChoices },
    project_id: { resource: 'projects' }
};
const milestonesSearchableFields: string[] = [
    'name',
    'project.name',
    'status'
];

export const MilestonesResource = (
    <Resource
        name={RESOURCE}
        icon={ICON}
        prefetch={PREFETCH}
        fieldSchema={ milestonesFieldSchema}
        actionDefs={ milestonesActionDefs}
        searchableFields={ milestonesSearchableFields}
        filters={filters}
        filtersPlacement="top"
        list={<MilestonesList/>}
        create={<MilestoneCreate/>}
        edit={<MilestoneEdit/>}
        show={<MilestoneShow/>}
        hasDialog
        hasLiveUpdate
        hasFilterChooser
        cardList={<MilestonesCardList/>}
        sort={{ field: 'name', order: 'ASC' }}
    />
)
export const MilestonesMenu = () => (
    <Menu.Item to={`/${RESOURCE}`} primaryText="Milestones" leftIcon={<ICON />} />
)
