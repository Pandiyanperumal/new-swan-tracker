import { Resource, createDefaults, tableDefaults,
	editDefaults, formDefaults, listDefaults,
	showDefaults, RowActions, DataTable, SimpleShowLayout, SimpleForm,
	type ResourceActionDefs, type FieldSchema, SimpleFileField, SimpleFileInput, CardGrid, createReferenceField, createReferenceInput, ChoicesLiveFilter, TextLiveFilter} from '@mahaswami/vc-frontend';
import { Work } from '@mui/icons-material';
import { Create, Edit, List, Menu, Show,
    type ListProps, TextField, TextInput, SelectField, SelectInput, required, useUnique} from "react-admin";

export const RESOURCE = "projects"
export const ICON = Work
export const PREFETCH: string[] = []

export const ProjectsReferenceField = createReferenceField(RESOURCE, PREFETCH);
export const ProjectsReferenceInput = createReferenceInput(RESOURCE, PREFETCH);
const projectsActionDefs: ResourceActionDefs = {};

export const statusChoices = [{ id: 'active', name: 'Active' }, { id: 'archived', name: 'Archived' }];
export const StatusChoiceField = (props: any) => <SelectField {...props} choices={statusChoices} />;

const filters = [
    <TextLiveFilter source="search" show />,
    <ChoicesLiveFilter source="status" label="Status" choiceLabels={statusChoices} show />
]

export const ProjectsList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)}>
            <DataTable {...tableDefaults(RESOURCE)}>
                <DataTable.Col source="name" />
                <DataTable.Col source="status" field={StatusChoiceField} />
                <DataTable.Col source="prefix" />
                <RowActions/>
            </DataTable>
        </List>
    )
}

export const ProjectsCardList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)} component={'div'}>
            <CardGrid title={<TextField source="name" variant='h6' />}>
                <SelectField source="status" choices={statusChoices} />
                <TextField source="prefix" />
            </CardGrid>
        </List>
    )
}

const ProjectForm = (props: any) => {
    const unique = useUnique();
    return (
        <SimpleForm {...formDefaults(props)}>
            <TextInput source="name" validate={required()} />
            <SelectInput source="status" choices={statusChoices} validate={required()} />
            <SimpleFileInput source="some_attachment_file_id" />
            <SimpleFileField source="some_attachment_file_id" title="some_attachment_file_name" />
            <TextInput source="prefix" validate={[required(), unique()]} />
        </SimpleForm>
    )
}

const ProjectEdit = (props: any) => {
    return (
        <Edit {...editDefaults(props)}>
            <ProjectForm />
        </Edit>
    )
}

const ProjectCreate = (props: any) => {
    return (
    	<Create {...createDefaults(props)}>
            <ProjectForm />
        </Create>
    )
}

const ProjectShow = (props: any) => {
    return (
        <Show {...showDefaults(props)}>
            <SimpleShowLayout>
                <TextField source="name" />
                <SelectField source="status" choices={statusChoices} />
                <SimpleFileField source="some_attachment_file_id" title="some_attachment_file_name" />
                <TextField source="prefix" />
            </SimpleShowLayout>
        </Show>
    )
}

const projectsFieldSchema: FieldSchema = {
    name: { required: true },
    status: { type: 'choice', ui: 'select', required: true, choices: statusChoices },
    some_attachment_file_id: {},
    prefix: { required: true, unique: true }
};
const projectsSearchableFields: string[] = [
    'name',
    'status',
    'prefix'
];

export const ProjectsResource = (
    <Resource
        name={RESOURCE}
        icon={ICON}
        prefetch={PREFETCH}
        fieldSchema={ projectsFieldSchema}
        actionDefs={ projectsActionDefs}
        searchableFields={ projectsSearchableFields}
        filters={filters}
        filtersPlacement="top"
        list={<ProjectsList/>}
        create={<ProjectCreate/>}
        edit={<ProjectEdit/>}
        show={<ProjectShow/>}
        hasDialog
        hasLiveUpdate
        cardList={<ProjectsCardList/>}
        sort={{ field: 'name', order: 'ASC' }}
    />
)
export const ProjectsMenu = () => (
    <Menu.Item to={`/${RESOURCE}`} primaryText="Projects" leftIcon={<ICON />} />
)
