import { Resource, createDefaults, tableDefaults,
	editDefaults, formDefaults, listDefaults,
	showDefaults, RowActions, DataTable, SimpleShowLayout, SimpleForm,
	type ResourceActionDefs, type FieldSchema, CardGrid, createReferenceField, createReferenceInput, ReferenceLiveFilter, TextLiveFilter} from '@mahaswami/vc-frontend';
import { Flag } from '@mui/icons-material';
import { Create, Edit, List, Menu, Show,
    type ListProps, TextField, TextInput, required} from "react-admin";
import { ProjectsReferenceField, ProjectsReferenceInput } from './projects.js';

export const RESOURCE = "priorities"
export const ICON = Flag
export const PREFETCH: string[] = ["projects"]

export const PrioritiesReferenceField = createReferenceField(RESOURCE, PREFETCH);
export const PrioritiesReferenceInput = createReferenceInput(RESOURCE, PREFETCH);
const prioritiesActionDefs: ResourceActionDefs = {};

const filters = [
    <TextLiveFilter source="search" show />,
    <ReferenceLiveFilter source="project_id" reference="projects" label="Project" />
]

export const PrioritiesList = (props: ListProps) => {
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

export const PrioritiesCardList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)} component={'div'}>
            <CardGrid title={<TextField source="name" variant='h6' />}>
                <ProjectsReferenceField source="project_id" />
            </CardGrid>
        </List>
    )
}

const PriorityForm = (props: any) => {
    return (
        <SimpleForm {...formDefaults(props)}>
            <TextInput source="name" validate={required()} />
            <ProjectsReferenceInput source="project_id" />
        </SimpleForm>
    )
}

const PriorityEdit = (props: any) => {
    return (
        <Edit {...editDefaults(props)}>
            <PriorityForm />
        </Edit>
    )
}

const PriorityCreate = (props: any) => {
    return (
    	<Create {...createDefaults(props)}>
            <PriorityForm />
        </Create>
    )
}

const PriorityShow = (props: any) => {
    return (
        <Show {...showDefaults(props)}>
            <SimpleShowLayout>
                <TextField source="name" />
                <ProjectsReferenceField source="project_id" />
            </SimpleShowLayout>
        </Show>
    )
}

const prioritiesFieldSchema: FieldSchema = {
    name: { required: true },
    project_id: { resource: 'projects' }
};
const prioritiesSearchableFields: string[] = [
    'name',
    'project.name'
];

export const PrioritiesResource = (
    <Resource
        name={RESOURCE}
        icon={ICON}
        prefetch={PREFETCH}
        fieldSchema={ prioritiesFieldSchema}
        actionDefs={ prioritiesActionDefs}
        searchableFields={ prioritiesSearchableFields}
        filters={filters}
        filtersPlacement="top"
        list={<PrioritiesList/>}
        create={<PriorityCreate/>}
        edit={<PriorityEdit/>}
        show={<PriorityShow/>}
        hasDialog
        hasLiveUpdate
        hasFilterChooser
        cardList={<PrioritiesCardList/>}
        sort={{ field: 'name', order: 'ASC' }}
    />
)
export const PrioritiesMenu = () => (
    <Menu.Item to={`/${RESOURCE}`} primaryText="Priorities" leftIcon={<ICON />} />
)
