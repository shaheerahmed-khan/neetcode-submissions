class LinkedList {

private:

int* arr = nullptr;
int size = 0;

public:
    LinkedList() {
    }

    int get(int index) {
        if( index >= 0 && index < this->size)
            return this->arr[index];

        return -1;
    }

    void insertHead(int val) {
        this->size++;
        int* temp = new int[size];

        for( int i = 1; i < this->size; i++)
            temp[i] = this->arr[i - 1];

        temp[0] = val;

        delete[] this->arr;

        this->arr = temp;
    }
    
    void insertTail(int val) {
        this->size++;

        int* temp = new int[size];

        for(int i = 0; i < this->size - 1; i++)
            temp[i] = this->arr[i];

        temp[size - 1] = val;

        delete[] this->arr;

        this->arr = temp;
    }

    bool remove(int index) {
        if(index < 0 || index >= size)
            return false;
        

        for(int i = index; i < this->size - 1; i++)
            this->arr[i] = this->arr[i + 1];

        this->size--;

        return true;
    }

    vector<int> getValues() {

        vector<int> temp(this->arr, this->arr + this->size);

        return temp;
    }
};
