import { Resource, createDefaults, tableDefaults,
	editDefaults, formDefaults, listDefaults,
	showDefaults, RowActions, DataTable, SimpleShowLayout, SimpleForm,
	type ResourceActionDefs, type FieldSchema, CardGrid, createReferenceField, createReferenceInput, ReferenceLiveFilter, TextLiveFilter} from '@mahaswami/vc-frontend';
import { Category } from '@mui/icons-material';
import { Create, Edit, List, Menu, Show,
    type ListProps, TextField, TextInput, required} from "react-admin";
import { ProjectsReferenceField, ProjectsReferenceInput } from './projects.js';

export const RESOURCE = "item_types"
export const ICON = Category
export const PREFETCH: string[] = ["projects"]

export const ItemTypesReferenceField = createReferenceField(RESOURCE, PREFETCH);
export const ItemTypesReferenceInput = createReferenceInput(RESOURCE, PREFETCH);
const itemTypesActionDefs: ResourceActionDefs = {};

const filters = [
    <TextLiveFilter source="search" show />,
    <ReferenceLiveFilter source="project_id" reference="projects" label="Project" />
]

export const ItemTypesList = (props: ListProps) => {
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

export const ItemTypesCardList = (props: ListProps) => {
    return (
        <List {...listDefaults(props)} component={'div'}>
            <CardGrid title={<TextField source="name" variant='h6' />}>
                <ProjectsReferenceField source="project_id" />
            </CardGrid>
        </List>
    )
}

const ItemTypeForm = (props: any) => {
    return (
        <SimpleForm {...formDefaults(props)}>
            <TextInput source="name" validate={required()} />
            <ProjectsReferenceInput source="project_id" />
        </SimpleForm>
    )
}

const ItemTypeEdit = (props: any) => {
    return (
        <Edit {...editDefaults(props)}>
            <ItemTypeForm />
        </Edit>
    )
}

const ItemTypeCreate = (props: any) => {
    return (
    	<Create {...createDefaults(props)}>
            <ItemTypeForm />
        </Create>
    )
}

const ItemTypeShow = (props: any) => {
    return (
        <Show {...showDefaults(props)}>
            <SimpleShowLayout>
                <TextField source="name" />
                <ProjectsReferenceField source="project_id" />
            </SimpleShowLayout>
        </Show>
    )
}

const itemTypesFieldSchema: FieldSchema = {
    name: { required: true },
    project_id: { resource: 'projects' }
};
const itemTypesSearchableFields: string[] = [
    'name',
    'project.name'
];

export const ItemTypesResource = (
    <Resource
        name={RESOURCE}
        icon={ICON}
        prefetch={PREFETCH}
        fieldSchema={ itemTypesFieldSchema}
        actionDefs={ itemTypesActionDefs}
        searchableFields={ itemTypesSearchableFields}
        filters={filters}
        filtersPlacement="top"
        list={<ItemTypesList/>}
        create={<ItemTypeCreate/>}
        edit={<ItemTypeEdit/>}
        show={<ItemTypeShow/>}
        hasDialog
        hasLiveUpdate
        hasFilterChooser
        cardList={<ItemTypesCardList/>}
        sort={{ field: 'name', order: 'ASC' }}
    />
)
export const ItemTypesMenu = () => (
    <Menu.Item to={`/${RESOURCE}`} primaryText="Item Types" leftIcon={<ICON />} />
)
