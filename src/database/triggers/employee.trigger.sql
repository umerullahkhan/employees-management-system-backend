CREATE OR REPLACE function notify_new_employee()
RETURNS TRIGGER AS $$
BEGIN 
        PERFORM pg_notify(
        'employee_channel',
        row_to_json(NEW)::text
        );
        RETURN NEW;
        END;
        $$ LANGUAGE plpgsql;


CREATE TRIGGER employee_created_trigger
AFTER INSERT ON employee.employees
FOR EACH ROW 
EXECUTE FUNCTION notify_new_employee();      