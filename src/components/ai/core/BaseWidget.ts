
/**
 * BaseWidget - Lớp cơ sở cho tất cả các widget
 * Cung cấp cấu trúc và các phương thức chung
 */

interface WidgetDefinition {
  type: string;
  name: string;
  shortName: string;
  description: string;
  triggers: string[];
  fields?: WidgetField[];
  actions?: WidgetAction[];
  defaultState?: any;
}

interface WidgetField {
  name: string;
  type: string;
  description: string;
  required?: boolean;
  enum?: string[];
}

interface WidgetAction {
  name: string;
  description: string;
  parameters?: any;
}

export class BaseWidget {
  type: string;
  name: string;
  shortName: string;
  description: string;
  triggers: string[];
  fields: WidgetField[];
  actions: WidgetAction[];
  defaultState: any;

  constructor(definition: WidgetDefinition) {
    if (!definition || !definition.type || !definition.name || !definition.triggers) {
      throw new Error('Widget definition is invalid. Missing type, name, or triggers.');
    }

    this.type = definition.type;
    this.name = definition.name;
    this.shortName = definition.shortName;
    this.description = definition.description;
    this.triggers = definition.triggers;
    this.fields = definition.fields || [];
    this.actions = definition.actions || [];
    this.defaultState = definition.defaultState || {};
  }

  // Tạo schema cho AI function calls
  getActionSchema(): any {
    return {
      createAction: {
        name: `create_${this.shortName}`,
        description: this.description,
        parameters: this.getFieldsSchema()
      },
      updateActions: this.actions.map(action => ({
        name: `${this.shortName}_${action.name}`,
        description: action.description,
        parameters: action.parameters || {}
      }))
    };
  }

  getFieldsSchema(): any {
    return {
      type: 'object',
      properties: this.fields.reduce((props: any, field: WidgetField) => {
        props[field.name] = {
          type: this.mapFieldType(field.type),
          description: field.description,
          ...(field.enum && { enum: field.enum })
        };
        return props;
      }, {}),
      required: this.fields.filter(f => f.required).map(f => f.name)
    };
  }

  mapFieldType(fieldType: string): string {
    const typeMap: Record<string, string> = {
      'text': 'string',
      'number': 'number',
      'email': 'string',
      'phone': 'string',
      'select': 'string',
      'boolean': 'boolean'
    };
    return typeMap[fieldType] || 'string';
  }
}

export default BaseWidget;
