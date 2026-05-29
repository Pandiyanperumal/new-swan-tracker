import { Resource, createDefaults, tableDefaults,
	editDefaults, formDefaults, listDefaults,
	showDefaults, RowActions, DataTable, SimpleShowLayout, SimpleForm,
	type ResourceActionDefs, type FieldSchema, CardGrid, createReferenceField, createReferenceInput, ReferenceLiveFilter, TextLiveFilter} from '@mahaswami/vc-frontend';
import { Task } from '@mui/icons-material';
import { Create, Edit, List, Menu, Show,
    type ListProps, TextField, TextInput, required} from "react-admin";
import { ProjectsReferenceField, ProjectsReferenceInput } from './projects.js';

export const RESOURCE = "resolutions"
export const ICON = Task
export const PREFETCH: string[] = ["projects"]

export const ResolutionsReferenceField = createReferenceField(RESOURCE, PREFETCH);
export const ResolutionsReferenceInput = createReferenceInput(RESOURCE, PREFETCH);
const resolutionsActionDefs: ResourceActionDefs = {};

const filters = [
    <TextLiveFilter source="search" show />,
    <ReferenceLiveFilter source="project_id" reference="projects" label="Project" />
]

export const ResolutionsList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)}>
            <DataTable {...tableDefaults(RESOURCE)}>
                <DataTable.Col source="name" />
                <DataTable.Col source="project_id" field={ProjectsReferenceField}/>
                <RowActions/>
            </DataTable>
        </List>
    )
}

export const ResolutionsCardList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)} component={'div'}>
            <CardGrid title={<TextField source="name" variant='h6' />}>
                <ProjectsReferenceField source="project_id" />
            </CardGrid>
        </List>
    )
}

const ResolutionForm = (props: any) => {
    return (
        <SimpleForm {...formDefaults(props)}>
            <TextInput source="name" validate={required()} />
            <ProjectsReferenceInput source="project_id" />
        </SimpleForm>
    )
}

const ResolutionEdit = (props: any) => {
    return (
        <Edit {...editDefaults(props)}>
            <ResolutionForm />
        </Edit>
    )
}

const ResolutionCreate = (props: any) => {
    return (
    	<Create {...createDefaults(props)}>
            <ResolutionForm />
        </Create>
    )
}

const ResolutionShow = (props: any) => {
    return (
        <Show {...showDefaults(props)}>
            <SimpleShowLayout>
                <TextField source="name" />
                <ProjectsReferenceField source="project_id" />
            </SimpleShowLayout>
        </Show>
    )
}

const resolutionsFieldSchema: FieldSchema = {
    name: { required: true },
    project_id: { resource: 'projects' }
};
const resolutionsSearchableFields: string[] = [
    'name',
    'project.name'
];

export const ResolutionsResource = (
    <Resource
        name={RESOURCE}
        icon={ICON}
        prefetch={PREFETCH}
        fieldSchema={ resolutionsFieldSchema}
        actionDefs={ resolutionsActionDefs}
        searchableFields={ resolutionsSearchableFields}
        filters={filters}
        filtersPlacement="top"
        list={<ResolutionsList/>}
        create={<ResolutionCreate/>}
        edit={<ResolutionEdit/>}
        show={<ResolutionShow/>}
        hasDialog
        hasLiveUpdate
        hasFilterChooser
        cardList={<ResolutionsCardList/>}
        sort={{ field: 'name', order: 'ASC' }}
    />
)
export const ResolutionsMenu = () => (
    <Menu.Item to={`/${RESOURCE}`} primaryText="Resolutions" leftIcon={<ICON />} />
)
