import { useState } from "react";

export const DynamicForm = ({
    title = '',
    fields = [],
    onSubmit,
    onClose
}) => {
    const initialState = {};
    fields.forEach(field => initialState[field.name] = "");

    const [formData, setFormData] = useState(initialState);

    const handleOnChange = (e, name) => {
        setFormData((prev) => ({
            ...prev,
            [name]: e.target.value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onSubmit(formData)
        onClose()
    }

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <div>
                        <span className="eyebrow">Quick Create</span>
                        <h2>{title}</h2>
                    </div>
                    <button type="button" className="modal-close" onClick={onClose} aria-label="Close form">
                        ×
                    </button>
                </div>

                <form className="modal-form" onSubmit={handleSubmit}>
                    {fields.map(field => (
                        <div className="form-grid" key={field.name}>
                            <label>{field.label}</label>
                        {field.type === "textarea" ? (
                            <textarea
                                required
                                value={formData[field.name]}
                                onChange={(e) => handleOnChange(e, field.name)}
                            />
                        ) : (
                            <input
                                required
                                value={formData[field.name]}
                                onChange={(e) => handleOnChange(e, field.name)}
                            />
                        )
                        }
                        </div>
                    ))}
                    <div className="modal-actions">
                        <button className="primary-button" type="submit">Submit</button>
                        <button className="secondary-button" type="button" onClick={onClose}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};
