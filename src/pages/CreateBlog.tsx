import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import useCreateBlog from "@/hooks/api/useCreateBlog";
import { createBlogSchema, type CreateBlogSchema } from "@/schemas/blog";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

function CreateBlog() {
    const { mutate, isPending } = useCreateBlog();

    const form = useForm<CreateBlogSchema>({
        resolver: zodResolver(createBlogSchema),
        defaultValues: {
            title: "",
            description: "",
            author: "",
            category: "",
            content: "",
            thumbnail: undefined,
        },
    });

    const handleCreate = async (values: CreateBlogSchema) => {
        mutate(values);
    };

    return (
        <div className="container mx-auto my-20 flex justify-center">
            <Card className="w-full sm:max-w-md">
                <CardHeader>
                    <CardTitle>Login Page</CardTitle>
                    <CardDescription>
                        Help us improve by reporting bugs you encounter.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form
                        id="form-create-blog"
                        onSubmit={form.handleSubmit(handleCreate)}
                    >
                        <FieldGroup>
                            <Controller
                                name="title"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="form-create-title">
                                            Title
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="form-create-title"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your blog title"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name="description"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="form-create-description">
                                            Description
                                        </FieldLabel>
                                        <Textarea
                                            {...field}
                                            id="form-create-description"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your blog description"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name="author"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="form-create-author">
                                            Author
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="form-create-author"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your blog author"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name="category"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="form-create-category">
                                            Category
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="form-create-category"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your blog category"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name="content"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="form-create-content">
                                            Content
                                        </FieldLabel>
                                        <Textarea
                                            {...field}
                                            id="form-create-content"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your blog content"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name="thumbnail"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="form-create-thumbnail">
                                            Thumbnail
                                        </FieldLabel>
                                        <Input
                                            id="form-create-thumbnail"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your blog thumbnail"
                                            type="file"
                                            onChange={(e) => {
                                                const file =
                                                    e.target.files?.[0];
                                                if (file) field.onChange(file);
                                            }}
                                        />
                                        {fieldState.invalid && (
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                        </FieldGroup>
                    </form>
                </CardContent>
                <CardFooter>
                    <Field orientation="horizontal">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => form.reset()}
                        >
                            Reset
                        </Button>
                        <Button
                            type="submit"
                            form="form-create-blog"
                            disabled={isPending}
                        >
                            {isPending ? "Loading" : "Submit"}
                        </Button>
                    </Field>
                </CardFooter>
            </Card>
        </div>
    );
}

export default CreateBlog;
