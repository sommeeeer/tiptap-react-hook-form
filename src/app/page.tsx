'use client'

import { useForm, Controller } from 'react-hook-form'
import Tiptap from '@/components/Tiptap'

interface FormData {
  title: string
  description: string
}

export default function Home() {
  const { control, handleSubmit, watch } = useForm<FormData>({
    defaultValues: {
      title: '',
      description: ''
    }
  })

  const onSubmit = (data: FormData) => {
    console.log('Form data:', data)
    alert('Form submitted! Check console for data.')
  }

  const watchedValues = watch()

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>React Hook Form + Tiptap Demo</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label htmlFor="title" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Title:
          </label>
          <Controller
            name="title"
            control={control}
            rules={{ required: 'Title is required' }}
            render={({ field, fieldState }) => (
              <>
                <input
                  {...field}
                  id="title"
                  type="text"
                  placeholder="Enter title..."
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    fontSize: '16px'
                  }}
                />
                {fieldState.error && (
                  <span style={{ color: 'red', fontSize: '14px' }}>{fieldState.error.message}</span>
                )}
              </>
            )}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Description:
          </label>
          <Controller
            name="description"
            control={control}
            rules={{ required: 'Description is required' }}
            render={({ field, fieldState }) => (
              <>
                <Tiptap
                  value={field.value}
                  onChange={field.onChange}
                />
                {fieldState.error && (
                  <span style={{ color: 'red', fontSize: '14px' }}>{fieldState.error.message}</span>
                )}
              </>
            )}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: '12px 24px',
            backgroundColor: '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            cursor: 'pointer'
          }}
        >
          Submit
        </button>
      </form>

      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <h3>Current Form Values:</h3>
        <pre>{JSON.stringify(watchedValues, null, 2)}</pre>
      </div>
    </div>
  )
}
