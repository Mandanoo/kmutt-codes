type TaskCounterProps = {
  total: number;
  remaining: number;
};

function TaskCounter({ total, remaining }: TaskCounterProps) {
    let message: string;

    if(total === 0){
        message = 'No tasks yet';
    } else if (remaining === 0){
        message = 'All done!';
    } else {
        message = `${remaining} of ${total} tasks remaining`;
    }

    return (
        <div style={{
            background: 'linear-gradient(135deg, #5b9bd5, #3a7bd5)',
            color: '#fff',
            textAlign: 'center',
            padding: '10px 20px',
            borderRadius: '25px',
            fontSize: '0.95rem',
            fontWeight: 500,
            marginBottom: '1.2rem',
        }}>
            {message}
        </div>
    );
}

export default TaskCounter;